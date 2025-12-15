import { motion } from 'framer-motion';
import { MapPin, Navigation, Info } from 'lucide-react';

// Store-specific layouts
const storeLayouts = {
  target: {
    sections: [
      { name: 'Grocery', aisles: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A10', 'A11', 'A12'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
      { name: 'Health & Beauty', aisles: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Household', aisles: ['C1', 'C2', 'C3', 'C4', 'C5'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
      { name: 'Electronics', aisles: ['E1', 'E2', 'E3', 'E4'], color: 'bg-yellow-100 border-yellow-300', textColor: 'text-yellow-700' },
      { name: 'Home', aisles: ['H1', 'H2', 'H3', 'H4'], color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-700' },
      { name: 'Baby & Kids', aisles: ['K1', 'K2', 'K3', 'K4', 'K5', 'K6'], color: 'bg-pink-100 border-pink-300', textColor: 'text-pink-700' },
    ],
  },
  costco: {
    sections: [
      { name: 'Electronics', aisles: ['TV Wall', 'E1', 'E2'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Grocery', aisles: ['A1', 'A2', 'A3', 'A4', 'A5'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
      { name: 'Refrigerated', aisles: ['Dairy', 'Deli', 'Bakery'], color: 'bg-cyan-100 border-cyan-300', textColor: 'text-cyan-700' },
      { name: 'Home', aisles: ['H1', 'H2', 'H3', 'H4', 'H5'], color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-700' },
      { name: 'Health', aisles: ['Pharmacy', 'Optical'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
    ],
  },
  walmart: {
    sections: [
      { name: 'Grocery', aisles: ['A1', 'A2', 'A3', 'A4', 'Produce'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
      { name: 'Electronics', aisles: ['E1', 'E2', 'E3', 'E4', 'E5'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Home', aisles: ['L1', 'L2', 'L3', 'L4', 'L5'], color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-700' },
      { name: 'Pharmacy', aisles: ['Pharmacy', 'Health'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
      { name: 'Garden', aisles: ['Garden Center'], color: 'bg-lime-100 border-lime-300', textColor: 'text-lime-700' },
    ],
  },
  macys: {
    sections: [
      { name: 'Floor 1 - Beauty', aisles: ['Beauty', 'Fragrance', 'Handbags', 'Jewelry'], color: 'bg-pink-100 border-pink-300', textColor: 'text-pink-700' },
      { name: 'Floor 1 - Men\'s', aisles: ['Designer', 'Casual', 'Shoes'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Floor 2 - Women\'s', aisles: ['Dresses', 'Casual', 'Shoes', 'Active'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
      { name: 'Floor 3 - Home', aisles: ['Bedding', 'Kitchen', 'Bath', 'Furniture'], color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-700' },
    ],
  },
  homedepot: {
    sections: [
      { name: 'Tools', aisles: ['A8', 'A10', 'A12'], color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-700' },
      { name: 'Lumber', aisles: ['Lumber Yard'], color: 'bg-amber-100 border-amber-300', textColor: 'text-amber-700' },
      { name: 'Paint', aisles: ['Paint Dept'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Plumbing', aisles: ['K5', 'P1', 'P2', 'P3'], color: 'bg-cyan-100 border-cyan-300', textColor: 'text-cyan-700' },
      { name: 'Garden', aisles: ['Garden Center'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
    ],
  },
  wholefoods: {
    sections: [
      { name: 'Produce', aisles: ['Produce', 'Organic'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
      { name: 'Meat & Seafood', aisles: ['Meat Counter', 'Seafood'], color: 'bg-red-100 border-red-300', textColor: 'text-red-700' },
      { name: 'Bakery', aisles: ['Bakery', 'Pastries'], color: 'bg-amber-100 border-amber-300', textColor: 'text-amber-700' },
      { name: 'Dairy & Frozen', aisles: ['Dairy', 'Frozen'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Wellness', aisles: ['Wellness', 'Supplements'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
    ],
  },
  bestbuy: {
    sections: [
      { name: 'Apple Shop', aisles: ['Apple Shop', 'Mac', 'iPad'], color: 'bg-gray-100 border-gray-300', textColor: 'text-gray-700' },
      { name: 'Computers', aisles: ['PC Laptops', 'Desktops'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'TVs & Audio', aisles: ['TV Wall', 'Home Audio', 'Headphones'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
      { name: 'Gaming', aisles: ['Gaming', 'Consoles'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
      { name: 'Mobile', aisles: ['Mobile', 'Accessories'], color: 'bg-orange-100 border-orange-300', textColor: 'text-orange-700' },
    ],
  },
  kroger: {
    sections: [
      { name: 'Produce', aisles: ['Produce', 'Organic'], color: 'bg-green-100 border-green-300', textColor: 'text-green-700' },
      { name: 'Meat & Deli', aisles: ['Meat Dept', 'Deli'], color: 'bg-red-100 border-red-300', textColor: 'text-red-700' },
      { name: 'Dairy', aisles: ['Dairy', 'Eggs'], color: 'bg-blue-100 border-blue-300', textColor: 'text-blue-700' },
      { name: 'Bakery', aisles: ['Bakery'], color: 'bg-amber-100 border-amber-300', textColor: 'text-amber-700' },
      { name: 'Frozen', aisles: ['Frozen', 'Ice Cream'], color: 'bg-cyan-100 border-cyan-300', textColor: 'text-cyan-700' },
      { name: 'Pharmacy', aisles: ['Pharmacy'], color: 'bg-purple-100 border-purple-300', textColor: 'text-purple-700' },
    ],
  },
};

function StoreMap({ highlightedAisle, store }) {
  const layout = storeLayouts[store.id] || storeLayouts.target;

  const isHighlighted = (aisle) => {
    if (!highlightedAisle) return false;
    return aisle.toLowerCase().includes(highlightedAisle.toLowerCase()) ||
           highlightedAisle.toLowerCase().includes(aisle.toLowerCase());
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-100" style={{ backgroundColor: `${store.color}10` }}>
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: store.color }}
          >
            <Navigation className="text-white" size={16} />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-gray-800">{store.name} Map</h2>
            <p className="text-xs text-gray-500">Store Layout</p>
          </div>
        </div>
        {highlightedAisle && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 flex items-center gap-2 text-sm px-3 py-2 rounded-lg"
            style={{ backgroundColor: `${store.color}15`, color: store.color }}
          >
            <MapPin size={14} />
            <span>Showing: <strong>{highlightedAisle}</strong></span>
          </motion.div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1 overflow-auto p-4">
        <div className="map-container rounded-xl border-2 border-gray-200 p-3 bg-white/80">
          {/* Entrance */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white text-center py-2 rounded-t-lg font-semibold text-sm mb-3"
            style={{ backgroundColor: store.color }}
          >
            🚪 ENTRANCE
          </motion.div>

          {/* Store sections */}
          <div className="space-y-3">
            {layout.sections.map((section, sectionIndex) => (
              <motion.div
                key={section.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: sectionIndex * 0.05 }}
                className={`p-3 rounded-xl border-2 ${section.color}`}
              >
                <div className={`text-xs font-bold mb-2 ${section.textColor}`}>
                  {section.name.toUpperCase()}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {section.aisles.map((aisle) => {
                    const highlighted = isHighlighted(aisle);
                    return (
                      <motion.div
                        key={aisle}
                        animate={highlighted ? {
                          scale: [1, 1.1, 1],
                          boxShadow: [`0 0 0 0 ${store.color}00`, `0 0 0 8px ${store.color}40`, `0 0 0 0 ${store.color}00`],
                        } : {}}
                        transition={{ duration: 1.5, repeat: highlighted ? Infinity : 0 }}
                        className={`relative px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          highlighted
                            ? 'text-white shadow-lg ring-2 ring-offset-2'
                            : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md border border-gray-200'
                        }`}
                        style={highlighted ? { 
                          backgroundColor: store.color,
                          ringColor: store.color,
                        } : {}}
                      >
                        {highlighted && (
                          <motion.div
                            className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                          >
                            <MapPin size={8} className="text-yellow-900" />
                          </motion.div>
                        )}
                        <div className="font-medium">{aisle}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Checkout */}
          <div className="mt-3 bg-gray-100 text-center py-2 rounded-lg text-xs text-gray-600 border border-gray-200">
            CHECKOUT • EXIT
          </div>
        </div>
      </div>

      {/* Tip */}
      <div className="p-3 border-t border-gray-100" style={{ backgroundColor: `${store.color}05` }}>
        <div className="flex items-start gap-2 text-xs text-gray-600">
          <Info size={14} className="mt-0.5 flex-shrink-0" style={{ color: store.color }} />
          <span>
            Ask me for directions and I'll highlight the location on the map!
          </span>
        </div>
      </div>
    </div>
  );
}

export default StoreMap;
