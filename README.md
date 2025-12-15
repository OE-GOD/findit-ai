# 🛒 FindIt AI

An AI-powered **universal store navigator** with voice search that helps you find items at any store!

![FindIt AI](https://img.shields.io/badge/FindIt-AI-9333ea?style=for-the-badge)
![Voice Enabled](https://img.shields.io/badge/Voice-Enabled-ec4899?style=for-the-badge)

## ✨ Features

- **🎤 Voice Search** - Just speak to find items instantly
- **🏪 Multi-Store Support** - Works with Target, Costco, Walmart, Macy's, Home Depot, Whole Foods, Best Buy, Kroger, and more!
- **📍 Exact Locations** - Get specific aisle numbers and sections
- **🗺️ Interactive Maps** - Visual store layouts with highlighted locations
- **🧭 Directions** - Step-by-step guidance from the entrance
- **💬 AI-Powered** - Natural language understanding with GPT-4o-mini

## 🏬 Supported Stores

| Store | Logo | Categories |
|-------|------|------------|
| Target | 🎯 | Grocery, Electronics, Home, Beauty, Baby |
| Costco | 🏪 | Grocery, Electronics, Home, Health |
| Walmart | 🔵 | Grocery, Electronics, Home, Pharmacy |
| Macy's | ⭐ | Women's, Men's, Beauty, Home |
| Home Depot | 🔨 | Tools, Lumber, Paint, Plumbing, Garden |
| Whole Foods | 🥬 | Produce, Meat, Bakery, Wellness |
| Best Buy | 💻 | Computers, TVs, Audio, Gaming, Phones |
| Kroger | 🛒 | Produce, Meat, Dairy, Bakery, Frozen |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Navigate to the project**
   ```bash
   cd target
   ```

2. **Set up your OpenAI API key**
   ```bash
   cp env.example .env
   # Edit .env and add your OPENAI_API_KEY
   ```

3. **Install dependencies**
   ```bash
   npm run install-all
   ```

4. **Start the app**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Frontend: http://localhost:5173
   - API: http://localhost:3001

## 🎤 Voice Search

Click the microphone button and speak naturally:
- "Where can I find milk?"
- "I'm looking for headphones"
- "Where is the paint section?"
- "Need baby formula"

The app uses the Web Speech API for voice recognition (works in Chrome, Edge, Safari).

## 🛠️ Tech Stack

### Backend
- **Express.js** - Fast web framework
- **OpenAI API** - GPT-4o-mini for AI responses
- **Node.js** - JavaScript runtime

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Web Speech API** - Voice recognition

## 📁 Project Structure

```
target/
├── server/
│   ├── index.js          # Express server & API
│   └── storeData.js      # Multi-store inventory data
├── client/
│   ├── src/
│   │   ├── App.jsx       # Main application
│   │   ├── components/
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── TypingIndicator.jsx
│   │   │   ├── WelcomeScreen.jsx
│   │   │   ├── StoreSelector.jsx
│   │   │   └── StoreMap.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── env.example
└── package.json
```

## 🎮 Example Questions

- "Where is the milk?" 
- "I need AirPods"
- "Looking for laundry detergent"
- "Where can I find a drill?"
- "Need organic produce"
- "Where's the TV section?"

## 📝 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/chat` | POST | Send a message to AI (include `storeId`) |
| `/api/stores` | GET | Get all supported stores |
| `/api/store/:storeId` | GET | Get specific store data |
| `/api/search` | GET | Search items (`?q=query&store=storeId`) |

## 🔮 Future Ideas

- [ ] Real product data integration via web scraping
- [ ] User-contributed aisle locations (crowdsourcing)
- [ ] Store-specific promotions and deals
- [ ] Shopping list with optimized walking route
- [ ] AR navigation with camera

## ⚠️ Disclaimer

This is a demo application using **simulated store data**. Not affiliated with any retailer. Store layouts and inventory are for demonstration purposes.

## 📄 License

MIT License - feel free to use this for your own projects!

---

Made with ❤️ for shoppers everywhere | **FindIt AI** 🛒
