import { motion } from 'framer-motion';
import { MapPin, Navigation, Sparkles, Mic, Store } from 'lucide-react';

function WelcomeScreen({ onStart, stores }) {
  const features = [
    { icon: Mic, title: 'Voice Search', desc: 'Just speak to find items instantly' },
    { icon: MapPin, title: 'Any Store', desc: 'Works with Target, Costco, Walmart & more' },
    { icon: Navigation, title: 'Directions', desc: 'Step-by-step guidance to your items' },
  ];

  const storeLogos = Object.values(stores).map(s => s.logo);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, Math.random() * -200],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 150, delay: 0.2 }}
        className="relative mb-6"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl flex items-center justify-center shadow-2xl shadow-purple-300/50 rotate-12">
          <motion.div 
            className="text-5xl -rotate-12"
            animate={{ rotate: [-12, -8, -12] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🛒
          </motion.div>
        </div>
        <motion.div
          className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          <Sparkles className="w-5 h-5 text-purple-500" />
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center mb-6"
      >
        <h1 className="font-display font-bold text-5xl sm:text-6xl text-gray-900 mb-3">
          FindIt <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">AI</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-md mx-auto">
          Your AI-powered shopping assistant for any store. Find items with voice search and get directions instantly.
        </p>
      </motion.div>

      {/* Store Logos */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-3 mb-8"
      >
        <span className="text-sm text-gray-400">Works with</span>
        <div className="flex items-center gap-2">
          {storeLogos.slice(0, 6).map((logo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1, type: 'spring' }}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-xl"
            >
              {logo}
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: 'spring' }}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shadow-sm text-xs font-medium text-gray-500"
          >
            +{Object.keys(stores).length - 6}
          </motion.div>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-wrap justify-center gap-4 mb-10 max-w-2xl"
      >
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass rounded-2xl p-4 w-full sm:w-auto sm:min-w-[180px] flex items-center gap-3 shadow-lg border border-white/50"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
              <feature.icon size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">{feature.title}</h3>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: 'spring' }}
        whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(147, 51, 234, 0.3)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="relative px-10 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-display font-bold text-xl rounded-full shadow-xl shadow-purple-300/50 hover:shadow-2xl transition-shadow group"
      >
        <span className="relative z-10 flex items-center gap-2">
          <Store size={22} />
          Start Shopping
        </span>
      </motion.button>

      {/* Disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="mt-8 text-xs text-gray-400 text-center max-w-md"
      >
        FindIt AI uses simulated store data for demonstration. 
        Not affiliated with any retailer. Voice search requires microphone permission.
      </motion.p>
    </div>
  );
}

export default WelcomeScreen;
