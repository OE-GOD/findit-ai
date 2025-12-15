import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import OpenAI from 'openai';
import { stores, storeInventory, getStoreLayout } from './storeData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from the built frontend (production)
app.use(express.static(join(__dirname, '../client/dist')));

// Initialize OpenAI client lazily to prevent startup crash
let openai = null;
const getOpenAI = () => {
  if (!openai && process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
};

// Generate system prompt for specific store
function getSystemPrompt(storeId) {
  const store = stores[storeId] || stores.target;
  const inventory = storeInventory[storeId] || storeInventory.target;
  const layout = getStoreLayout(storeId);

  return `You are a friendly and helpful store assistant named "FindIt AI" ${store.logo}. You're currently helping a customer at ${store.name}.

Your job is to help customers find items in the store. When a customer asks about an item:
1. Identify the item they're looking for
2. Find it in the store data provided
3. Give them the exact aisle/department and section
4. Provide clear walking directions from the store entrance
5. Suggest related items they might need
6. Mention the price if available

Be conversational, friendly, and helpful! Use the store's emoji ${store.logo} occasionally.
If you can't find an exact match, suggest similar items or ask clarifying questions.

CURRENT STORE: ${store.name}
STORE TAGLINE: ${store.tagline}

Store Layout:
${layout}

Available Items Database:
${JSON.stringify(inventory, null, 2)}

When giving directions:
- Reference the store layout above
- Use department names and aisle numbers
- Be specific about which section (left/right, top/bottom shelf)
- Mention nearby landmarks or departments

Always respond in a helpful, upbeat manner like a real store associate would!
If asked about items not in the database, use your knowledge to give a reasonable guess based on the store layout and typical store organization.`;
}

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [], storeId = 'target' } = req.body;

    const client = getOpenAI();
    if (!client) {
      return res.status(500).json({ 
        error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env file.' 
      });
    }

    const messages = [
      { role: 'system', content: getSystemPrompt(storeId) },
      ...history.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = completion.choices[0].message.content;

    res.json({ reply });
  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ 
      error: 'Failed to get response from AI. Please check your API key and try again.' 
    });
  }
});

// Get all stores
app.get('/api/stores', (req, res) => {
  res.json(stores);
});

// Get specific store data
app.get('/api/store/:storeId', (req, res) => {
  const { storeId } = req.params;
  const store = stores[storeId];
  const inventory = storeInventory[storeId];
  
  if (!store) {
    return res.status(404).json({ error: 'Store not found' });
  }
  
  res.json({ store, inventory });
});

// Search items across a store
app.get('/api/search', (req, res) => {
  const { q, store: storeId = 'target' } = req.query;
  if (!q) {
    return res.json([]);
  }
  
  const inventory = storeInventory[storeId] || storeInventory.target;
  const query = q.toLowerCase();
  const results = [];
  
  for (const [category, items] of Object.entries(inventory)) {
    for (const item of items) {
      if (item.name.toLowerCase().includes(query) || 
          item.keywords?.some(k => k.includes(query))) {
        results.push({ ...item, category });
      }
    }
  }
  
  res.json(results);
});

// Serve React app for any non-API routes (SPA catch-all)
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🛒 FindIt AI API running on http://localhost:${PORT}`);
});
