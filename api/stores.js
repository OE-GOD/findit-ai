const stores = {
  target: { id: 'target', name: 'Target', logo: '🎯', color: '#CC0000' },
  costco: { id: 'costco', name: 'Costco', logo: '🏪', color: '#E31837' },
  walmart: { id: 'walmart', name: 'Walmart', logo: '🔵', color: '#0071CE' },
  macys: { id: 'macys', name: "Macy's", logo: '⭐', color: '#E21A2C' },
  homedepot: { id: 'homedepot', name: 'Home Depot', logo: '🔨', color: '#F96302' },
  wholefoods: { id: 'wholefoods', name: 'Whole Foods', logo: '🥬', color: '#00674B' },
  bestbuy: { id: 'bestbuy', name: 'Best Buy', logo: '💻', color: '#0046BE' },
  kroger: { id: 'kroger', name: 'Kroger', logo: '🛒', color: '#E35205' },
};

export default function handler(req, res) {
  res.json(stores);
}

