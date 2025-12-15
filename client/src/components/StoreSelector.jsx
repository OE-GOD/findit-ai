import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

function StoreSelector({ stores, selectedStore, onSelect, onClose }) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Dropdown */}
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
      >
        <div className="p-2">
          <p className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Select Store
          </p>
          
          <div className="space-y-1">
            {Object.values(stores).map((store, index) => (
              <motion.button
                key={store.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => onSelect(store)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                  selectedStore.id === store.id
                    ? 'bg-gray-100'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm"
                  style={{ backgroundColor: `${store.color}15` }}
                >
                  {store.logo}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-gray-800">{store.name}</p>
                </div>
                {selectedStore.id === store.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: store.color }}
                  >
                    <Check size={12} className="text-white" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
        
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
          <p className="text-xs text-gray-500 text-center">
            More stores coming soon! 🏬
          </p>
        </div>
      </motion.div>
    </>
  );
}

export default StoreSelector;

