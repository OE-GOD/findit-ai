import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Mic, MicOff, Map, ChevronDown, Store, Sparkles } from 'lucide-react';
import ChatMessage from './components/ChatMessage';
import TypingIndicator from './components/TypingIndicator';
import StoreMap from './components/StoreMap';
import WelcomeScreen from './components/WelcomeScreen';
import StoreSelector from './components/StoreSelector';

const STORES = {
  target: { id: 'target', name: 'Target', logo: '🎯', color: '#CC0000' },
  costco: { id: 'costco', name: 'Costco', logo: '🏪', color: '#E31837' },
  walmart: { id: 'walmart', name: 'Walmart', logo: '🔵', color: '#0071CE' },
  macys: { id: 'macys', name: "Macy's", logo: '⭐', color: '#E21A2C' },
  homedepot: { id: 'homedepot', name: 'Home Depot', logo: '🔨', color: '#F96302' },
  wholefoods: { id: 'wholefoods', name: 'Whole Foods', logo: '🥬', color: '#00674B' },
  bestbuy: { id: 'bestbuy', name: 'Best Buy', logo: '💻', color: '#0046BE' },
  kroger: { id: 'kroger', name: 'Kroger', logo: '🛒', color: '#E35205' },
};

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [highlightedAisle, setHighlightedAisle] = useState(null);
  const [started, setStarted] = useState(false);
  const [selectedStore, setSelectedStore] = useState(STORES.target);
  const [showStoreSelector, setShowStoreSelector] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (started && inputRef.current) {
      inputRef.current.focus();
    }
  }, [started]);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSpeechSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          const transcript = Array.from(event.results)
            .map(result => result[0].transcript)
            .join('');
          setInput(transcript);
        };

        recognition.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleListening = useCallback(() => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setInput('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  }, [isListening]);

  // Extract aisle from message for highlighting
  const extractAisle = (text) => {
    const aisleMatch = text.match(/[A-Z]\d+|Aisle\s+([A-Z]?\d+)/i);
    if (aisleMatch) {
      return aisleMatch[0].replace(/Aisle\s+/i, '').toUpperCase();
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages,
          storeId: selectedStore.id,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `Sorry, I encountered an error: ${data.error}. Please make sure your OpenAI API key is set up correctly.`,
        }]);
      } else {
        const aisle = extractAisle(data.reply);
        if (aisle) {
          setHighlightedAisle(aisle);
        }
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: data.reply,
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I couldn\'t connect to the server. Please make sure the backend is running.',
      }]);
    }

    setIsLoading(false);
  };

  const handleQuickAction = (question) => {
    setInput(question);
    setTimeout(() => {
      const form = document.querySelector('form');
      form?.dispatchEvent(new Event('submit', { bubbles: true }));
    }, 100);
  };

  const handleStoreChange = (store) => {
    setSelectedStore(store);
    setShowStoreSelector(false);
    setMessages([]);
    setHighlightedAisle(null);
  };

  const quickActions = [
    { icon: '🔍', text: 'Where is the milk?' },
    { icon: '🎧', text: 'Looking for headphones' },
    { icon: '🧹', text: 'Need cleaning supplies' },
    { icon: '💊', text: 'Where is medicine?' },
  ];

  if (!started) {
    return <WelcomeScreen onStart={() => setStarted(true)} stores={STORES} />;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ '--store-color': selectedStore.color }}>
      {/* Header */}
      <header className="glass sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg"
                style={{ backgroundColor: selectedStore.color }}
              >
                <span>{selectedStore.logo}</span>
              </div>
            </motion.div>
            <div>
              <h1 className="font-display font-bold text-xl text-gray-900">
                FindIt <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">AI</span>
              </h1>
              <p className="text-xs text-gray-500">Universal Store Navigator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Store Selector */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowStoreSelector(!showStoreSelector)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-gray-200 hover:border-gray-300 transition-all shadow-sm"
              >
                <span className="text-lg">{selectedStore.logo}</span>
                <span className="font-medium text-gray-700 hidden sm:inline">{selectedStore.name}</span>
                <ChevronDown size={16} className={`text-gray-400 transition-transform ${showStoreSelector ? 'rotate-180' : ''}`} />
              </motion.button>
              
              <AnimatePresence>
                {showStoreSelector && (
                  <StoreSelector 
                    stores={STORES} 
                    selectedStore={selectedStore}
                    onSelect={handleStoreChange}
                    onClose={() => setShowStoreSelector(false)}
                  />
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMap(!showMap)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                showMap 
                  ? 'text-white shadow-lg' 
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300'
              }`}
              style={showMap ? { backgroundColor: selectedStore.color } : {}}
            >
              <Map size={18} />
              <span className="hidden sm:inline">{showMap ? 'Hide Map' : 'Map'}</span>
            </motion.button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row max-w-6xl mx-auto w-full p-4 gap-4">
        {/* Chat Section */}
        <div className="flex-1 flex flex-col glass rounded-3xl shadow-xl overflow-hidden">
          {/* Store Banner */}
          <div 
            className="px-4 py-2 text-white text-sm font-medium flex items-center gap-2"
            style={{ backgroundColor: selectedStore.color }}
          >
            <Store size={16} />
            <span>Shopping at {selectedStore.name}</span>
            <span className="ml-auto opacity-75">Ask me anything!</span>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[400px] max-h-[55vh] lg:max-h-[65vh]">
            {messages.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-6"
              >
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  {selectedStore.logo}
                </motion.div>
                <h2 className="font-display font-bold text-2xl text-gray-800 mb-2">
                  Welcome to {selectedStore.name}!
                </h2>
                <p className="text-gray-500 mb-6 max-w-md">
                  I'm your AI shopping assistant. Ask me where to find anything, and I'll give you exact directions!
                </p>
                
                <div className="grid grid-cols-2 gap-2 w-full max-w-md">
                  {quickActions.map((action, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleQuickAction(action.text)}
                      className="flex items-center gap-2 p-3 bg-white/80 rounded-xl border border-gray-100 hover:shadow-md transition-all text-left group"
                      style={{ '--hover-color': selectedStore.color }}
                    >
                      <span className="text-2xl">{action.icon}</span>
                      <span className="text-sm text-gray-700 group-hover:text-gray-900">{action.text}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <>
                <AnimatePresence mode="popLayout">
                  {messages.map((message, index) => (
                    <ChatMessage 
                      key={index} 
                      message={message} 
                      index={index}
                      storeColor={selectedStore.color}
                      storeLogo={selectedStore.logo}
                    />
                  ))}
                </AnimatePresence>
                {isLoading && <TypingIndicator storeColor={selectedStore.color} />}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Section */}
          <div className="p-4 border-t border-gray-100 bg-white/50">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? "Listening... speak now 🎤" : `Find anything at ${selectedStore.name}...`}
                  className={`w-full px-5 py-3 pr-12 rounded-full border-2 transition-colors bg-white text-gray-800 placeholder-gray-400 ${
                    isListening 
                      ? 'border-purple-500 bg-purple-50 animate-pulse' 
                      : 'border-gray-200 focus:outline-none'
                  }`}
                  style={{ '--focus-color': selectedStore.color }}
                  onFocus={(e) => e.target.style.borderColor = selectedStore.color}
                  onBlur={(e) => !isListening && (e.target.style.borderColor = '#e5e7eb')}
                  disabled={isLoading || isListening}
                />
                <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              </div>
              
              {/* Microphone Button */}
              {speechSupported && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={toggleListening}
                  disabled={isLoading}
                  className={`p-3 rounded-full font-medium shadow-lg transition-all flex items-center justify-center ${
                    isListening
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white animate-pulse'
                      : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-purple-400 hover:text-purple-500'
                  }`}
                  title={isListening ? 'Stop listening' : 'Start voice input'}
                >
                  {isListening ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <MicOff size={20} />
                    </motion.div>
                  ) : (
                    <Mic size={20} />
                  )}
                </motion.button>
              )}
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isLoading || !input.trim()}
                className="px-6 py-3 text-white rounded-full font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-xl transition-shadow flex items-center gap-2"
                style={{ backgroundColor: selectedStore.color }}
              >
                <Send size={18} />
                <span className="hidden sm:inline">Send</span>
              </motion.button>
            </form>
            
            {/* Voice input hint */}
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 flex items-center justify-center gap-2 text-sm text-purple-600"
              >
                <motion.div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-purple-500 rounded-full"
                      animate={{ height: [8, 20, 8] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </motion.div>
                <span>Listening... say what you're looking for</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Map Section */}
        <AnimatePresence>
          {showMap && (
            <motion.div
              initial={{ opacity: 0, x: 50, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 'auto' }}
              exit={{ opacity: 0, x: 50, width: 0 }}
              className="lg:w-[400px] glass rounded-3xl shadow-xl overflow-hidden"
            >
              <StoreMap 
                highlightedAisle={highlightedAisle} 
                store={selectedStore}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>🛒 FindIt AI • Universal Store Navigator • Voice-Powered Shopping Assistant</p>
      </footer>
    </div>
  );
}

export default App;
