import OpenAI from 'openai';

const stores = {
  target: { id: 'target', name: 'Target', logo: '🎯', tagline: 'Expect More. Pay Less.' },
  costco: { id: 'costco', name: 'Costco', logo: '🏪', tagline: 'Wholesale Club' },
  walmart: { id: 'walmart', name: 'Walmart', logo: '🔵', tagline: 'Save Money. Live Better.' },
  macys: { id: 'macys', name: "Macy's", logo: '⭐', tagline: "The Magic of Macy's" },
  homedepot: { id: 'homedepot', name: 'Home Depot', logo: '🔨', tagline: 'How Doers Get More Done' },
  wholefoods: { id: 'wholefoods', name: 'Whole Foods', logo: '🥬', tagline: "America's Healthiest Grocery Store" },
  bestbuy: { id: 'bestbuy', name: 'Best Buy', logo: '💻', tagline: 'Expert Service. Unbeatable Price.' },
  kroger: { id: 'kroger', name: 'Kroger', logo: '🛒', tagline: 'Fresh for Everyone' },
};

const storeInventory = {
  target: {
    "Grocery": [
      { name: "Coca-Cola 12-pack", aisle: "A12", section: "Left side, middle shelf", price: "$6.99" },
      { name: "Good & Gather Whole Milk", aisle: "A1", section: "Refrigerated wall", price: "$3.99" },
      { name: "Cheerios Cereal", aisle: "A6", section: "Left side, top shelf", price: "$4.99" },
      { name: "Lay's Classic Chips", aisle: "A10", section: "Right side, top shelf", price: "$4.29" },
    ],
    "Electronics": [
      { name: "Apple AirPods Pro", aisle: "E1", section: "Locked case", price: "$249.00" },
      { name: "JBL Bluetooth Speaker", aisle: "E2", section: "Wall display", price: "$49.99" },
    ],
    "Home": [
      { name: "Keurig Coffee Maker", aisle: "H1", section: "Left side", price: "$79.99" },
    ],
    "Beauty": [
      { name: "Tylenol Extra Strength", aisle: "B1", section: "Eye level", price: "$9.99" },
      { name: "Crest Toothpaste", aisle: "B3", section: "Middle shelf", price: "$4.99" },
    ],
    "Household": [
      { name: "Tide Detergent", aisle: "C1", section: "Bottom shelf", price: "$12.99" },
      { name: "Bounty Paper Towels", aisle: "C2", section: "End cap", price: "$18.99" },
    ],
  },
  costco: {
    "Grocery": [
      { name: "Kirkland Water (40-pack)", aisle: "A1", section: "Pallet, center", price: "$4.99" },
      { name: "Rotisserie Chicken", aisle: "Deli", section: "Hot food counter", price: "$4.99" },
    ],
    "Electronics": [
      { name: "Samsung 65\" 4K TV", aisle: "TV Wall", section: "Display area", price: "$599.99" },
      { name: "Apple MacBook Air", aisle: "E1", section: "Locked case", price: "$999.99" },
    ],
  },
  walmart: {
    "Grocery": [
      { name: "Great Value Milk", aisle: "A1", section: "Dairy cooler", price: "$2.99" },
      { name: "Bananas", aisle: "Produce", section: "Front of produce", price: "$0.58/lb" },
    ],
    "Electronics": [
      { name: "onn. 50\" Roku TV", aisle: "E1", section: "TV wall", price: "$198.00" },
      { name: "Nintendo Switch", aisle: "E5", section: "Gaming section", price: "$299.00" },
    ],
  },
  macys: {
    "Beauty": [
      { name: "Clinique Moisturizer", aisle: "Floor 1", section: "Beauty counter", price: "$39.99" },
      { name: "Chanel No. 5 Perfume", aisle: "Floor 1", section: "Fragrance", price: "$105.00" },
    ],
    "Women's": [
      { name: "Calvin Klein Dress", aisle: "Floor 1", section: "Designer section", price: "$89.99" },
      { name: "Michael Kors Handbag", aisle: "Floor 1", section: "Handbags", price: "$199.99" },
    ],
  },
  homedepot: {
    "Tools": [
      { name: "DeWalt Drill Set", aisle: "A10", section: "Power tools", price: "$149.00" },
      { name: "Milwaukee Tool Set", aisle: "A12", section: "Hand tools", price: "$199.00" },
    ],
    "Garden": [
      { name: "Miracle-Gro Soil", aisle: "Garden Center", section: "Soil & mulch", price: "$12.99" },
    ],
  },
  wholefoods: {
    "Produce": [
      { name: "Organic Avocados", aisle: "Produce", section: "Front entrance", price: "$2.49" },
      { name: "Organic Baby Spinach", aisle: "Produce", section: "Leafy greens", price: "$5.99" },
    ],
    "Wellness": [
      { name: "365 Multivitamins", aisle: "Wellness", section: "Vitamins aisle", price: "$19.99" },
    ],
  },
  bestbuy: {
    "Computers": [
      { name: "MacBook Pro 14\"", aisle: "Apple Shop", section: "Mac section", price: "$1,999" },
      { name: "iPad Pro 12.9\"", aisle: "Apple Shop", section: "iPad section", price: "$1,099" },
    ],
    "Gaming": [
      { name: "PlayStation 5", aisle: "Gaming", section: "Consoles", price: "$499" },
      { name: "Xbox Series X", aisle: "Gaming", section: "Consoles", price: "$499" },
    ],
  },
  kroger: {
    "Produce": [
      { name: "Bananas", aisle: "Produce", section: "Front of store", price: "$0.59/lb" },
    ],
    "Dairy": [
      { name: "Kroger Milk", aisle: "Dairy", section: "Back wall", price: "$3.49" },
    ],
    "Bakery": [
      { name: "Fresh Baked Bread", aisle: "Bakery", section: "Bread wall", price: "$2.99" },
    ],
  },
};

function getSystemPrompt(storeId) {
  const store = stores[storeId] || stores.target;
  const inventory = storeInventory[storeId] || storeInventory.target;

  return `You are a friendly store assistant named "FindIt AI" ${store.logo}. You're helping a customer at ${store.name}.

Help customers find items. When asked about an item:
1. Find it in the store data
2. Give the exact aisle/department and section
3. Provide directions from the entrance
4. Mention the price if available

Be conversational and helpful! Use ${store.logo} occasionally.

CURRENT STORE: ${store.name}
TAGLINE: ${store.tagline}

Available Items:
${JSON.stringify(inventory, null, 2)}

If an item isn't in the database, give a reasonable guess based on typical store organization.`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, history = [], storeId = 'target' } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ 
        error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to environment variables.' 
      });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const messages = [
      { role: 'system', content: getSystemPrompt(storeId) },
      ...history.map(msg => ({ role: msg.role, content: msg.content })),
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ error: 'Failed to get response from AI.' });
  }
}

