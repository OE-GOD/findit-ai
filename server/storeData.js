// Universal Store Data - Supports multiple retailers
export const stores = {
  target: {
    id: 'target',
    name: 'Target',
    logo: '🎯',
    color: '#CC0000',
    tagline: 'Expect More. Pay Less.',
    categories: ['Grocery', 'Electronics', 'Home', 'Beauty', 'Baby', 'Clothing', 'Pets'],
  },
  costco: {
    id: 'costco',
    name: 'Costco',
    logo: '🏪',
    color: '#E31837',
    tagline: 'Wholesale Club',
    categories: ['Grocery', 'Electronics', 'Home', 'Health', 'Office', 'Clothing', 'Auto'],
  },
  walmart: {
    id: 'walmart',
    name: 'Walmart',
    logo: '🔵',
    color: '#0071CE',
    tagline: 'Save Money. Live Better.',
    categories: ['Grocery', 'Electronics', 'Home', 'Pharmacy', 'Baby', 'Auto', 'Garden'],
  },
  macys: {
    id: 'macys',
    name: "Macy's",
    logo: '⭐',
    color: '#E21A2C',
    tagline: 'The Magic of Macy\'s',
    categories: ['Women\'s', 'Men\'s', 'Kids', 'Home', 'Beauty', 'Jewelry', 'Shoes'],
  },
  homedepot: {
    id: 'homedepot',
    name: 'Home Depot',
    logo: '🔨',
    color: '#F96302',
    tagline: 'How Doers Get More Done',
    categories: ['Lumber', 'Tools', 'Paint', 'Plumbing', 'Electrical', 'Garden', 'Appliances'],
  },
  wholefoods: {
    id: 'wholefoods',
    name: 'Whole Foods',
    logo: '🥬',
    color: '#00674B',
    tagline: 'America\'s Healthiest Grocery Store',
    categories: ['Produce', 'Meat', 'Seafood', 'Bakery', 'Dairy', 'Frozen', 'Wellness'],
  },
  bestbuy: {
    id: 'bestbuy',
    name: 'Best Buy',
    logo: '💻',
    color: '#0046BE',
    tagline: 'Expert Service. Unbeatable Price.',
    categories: ['Computers', 'TVs', 'Audio', 'Phones', 'Gaming', 'Appliances', 'Smart Home'],
  },
  kroger: {
    id: 'kroger',
    name: 'Kroger',
    logo: '🛒',
    color: '#E35205',
    tagline: 'Fresh for Everyone',
    categories: ['Produce', 'Meat', 'Dairy', 'Bakery', 'Frozen', 'Pharmacy', 'Deli'],
  },
};

// Store-specific inventory data
export const storeInventory = {
  target: {
    "Grocery": [
      { name: "Coca-Cola 12-pack", aisle: "A12", section: "Left side, middle shelf", price: "$6.99", keywords: ["coke", "soda", "drinks"] },
      { name: "Good & Gather Whole Milk", aisle: "A1", section: "Refrigerated wall", price: "$3.99", keywords: ["milk", "dairy"] },
      { name: "Cheerios Cereal", aisle: "A6", section: "Left side, top shelf", price: "$4.99", keywords: ["cereal", "breakfast"] },
      { name: "Lay's Classic Chips", aisle: "A10", section: "Right side, top shelf", price: "$4.29", keywords: ["chips", "snacks"] },
      { name: "Oreo Cookies", aisle: "A11", section: "Left side, eye level", price: "$4.99", keywords: ["cookies", "snacks"] },
    ],
    "Electronics": [
      { name: "Apple AirPods Pro", aisle: "E1", section: "Locked case", price: "$249.00", keywords: ["airpods", "headphones", "apple"] },
      { name: "JBL Bluetooth Speaker", aisle: "E2", section: "Wall display", price: "$49.99", keywords: ["speaker", "bluetooth"] },
      { name: "iPhone Charger Cable", aisle: "E2", section: "Accessory wall", price: "$19.99", keywords: ["charger", "cable", "iphone"] },
    ],
    "Home": [
      { name: "Keurig Coffee Maker", aisle: "H1", section: "Left side", price: "$79.99", keywords: ["coffee", "keurig"] },
      { name: "Pyrex Storage Set", aisle: "H2", section: "Top shelf", price: "$19.99", keywords: ["storage", "containers"] },
    ],
    "Beauty": [
      { name: "Tylenol Extra Strength", aisle: "B1", section: "Eye level", price: "$9.99", keywords: ["tylenol", "pain", "medicine"] },
      { name: "Crest Toothpaste", aisle: "B3", section: "Middle shelf", price: "$4.99", keywords: ["toothpaste", "dental"] },
      { name: "Pantene Shampoo", aisle: "B5", section: "Eye level", price: "$6.99", keywords: ["shampoo", "hair"] },
    ],
    "Baby": [
      { name: "Pampers Diapers", aisle: "K1", section: "Bottom shelf", price: "$24.99", keywords: ["diapers", "baby"] },
      { name: "Similac Formula", aisle: "K2", section: "Locked case", price: "$29.99", keywords: ["formula", "baby"] },
    ],
    "Household": [
      { name: "Tide Detergent", aisle: "C1", section: "Bottom shelf", price: "$12.99", keywords: ["tide", "laundry", "detergent"] },
      { name: "Bounty Paper Towels", aisle: "C2", section: "End cap", price: "$18.99", keywords: ["paper towels"] },
      { name: "Clorox Wipes", aisle: "C3", section: "Middle shelf", price: "$5.99", keywords: ["clorox", "cleaning", "wipes"] },
    ],
  },
  
  costco: {
    "Grocery": [
      { name: "Kirkland Water (40-pack)", aisle: "A1", section: "Pallet, center aisle", price: "$4.99", keywords: ["water", "kirkland"] },
      { name: "Rotisserie Chicken", aisle: "Deli", section: "Hot food counter", price: "$4.99", keywords: ["chicken", "rotisserie"] },
      { name: "Kirkland Olive Oil (2L)", aisle: "A5", section: "Left side", price: "$16.99", keywords: ["olive oil", "cooking"] },
      { name: "Organic Eggs (24ct)", aisle: "Dairy", section: "Refrigerated aisle", price: "$8.99", keywords: ["eggs", "organic"] },
    ],
    "Electronics": [
      { name: "Samsung 65\" 4K TV", aisle: "TV Wall", section: "Display area", price: "$599.99", keywords: ["tv", "samsung", "4k"] },
      { name: "Apple MacBook Air", aisle: "E1", section: "Locked case", price: "$999.99", keywords: ["macbook", "laptop", "apple"] },
      { name: "Bose Headphones", aisle: "E2", section: "Audio section", price: "$279.99", keywords: ["headphones", "bose"] },
    ],
    "Home": [
      { name: "KitchenAid Mixer", aisle: "H3", section: "Appliance aisle", price: "$349.99", keywords: ["mixer", "kitchenaid"] },
      { name: "Dyson Vacuum", aisle: "H5", section: "Floor care", price: "$399.99", keywords: ["vacuum", "dyson"] },
    ],
    "Health": [
      { name: "Kirkland Vitamin D (500ct)", aisle: "Pharmacy", section: "Vitamin aisle", price: "$12.99", keywords: ["vitamins", "vitamin d"] },
      { name: "Advil (360ct)", aisle: "Pharmacy", section: "Pain relief", price: "$18.99", keywords: ["advil", "pain", "medicine"] },
    ],
  },
  
  walmart: {
    "Grocery": [
      { name: "Great Value Milk (gallon)", aisle: "A1", section: "Dairy cooler", price: "$2.99", keywords: ["milk", "dairy"] },
      { name: "Bananas (bunch)", aisle: "Produce", section: "Front of produce", price: "$0.58/lb", keywords: ["bananas", "fruit"] },
      { name: "Wonder Bread", aisle: "A4", section: "Bread aisle", price: "$2.49", keywords: ["bread"] },
      { name: "Great Value Eggs (18ct)", aisle: "A1", section: "Dairy cooler", price: "$3.99", keywords: ["eggs"] },
    ],
    "Electronics": [
      { name: "onn. 50\" Roku TV", aisle: "E1", section: "TV wall", price: "$198.00", keywords: ["tv", "roku"] },
      { name: "Apple AirPods", aisle: "E3", section: "Locked case", price: "$129.00", keywords: ["airpods", "apple"] },
      { name: "Nintendo Switch", aisle: "E5", section: "Gaming section", price: "$299.00", keywords: ["nintendo", "switch", "gaming"] },
    ],
    "Home": [
      { name: "Mainstays Bedding Set", aisle: "L3", section: "Bedding aisle", price: "$24.99", keywords: ["bedding", "sheets"] },
      { name: "Better Homes Towels", aisle: "L5", section: "Bath section", price: "$9.99", keywords: ["towels", "bath"] },
    ],
    "Pharmacy": [
      { name: "Equate Ibuprofen (500ct)", aisle: "Pharmacy", section: "Pain relief", price: "$8.99", keywords: ["ibuprofen", "pain"] },
      { name: "Equate Allergy Relief", aisle: "Pharmacy", section: "Allergy section", price: "$14.99", keywords: ["allergy", "medicine"] },
    ],
  },
  
  macys: {
    "Women's": [
      { name: "Calvin Klein Dress", aisle: "Floor 1", section: "Designer section", price: "$89.99", keywords: ["dress", "calvin klein"] },
      { name: "Michael Kors Handbag", aisle: "Floor 1", section: "Handbags", price: "$199.99", keywords: ["handbag", "michael kors", "purse"] },
      { name: "Nike Running Shoes", aisle: "Floor 2", section: "Women's shoes", price: "$99.99", keywords: ["shoes", "nike", "running"] },
    ],
    "Men's": [
      { name: "Polo Ralph Lauren Shirt", aisle: "Floor 1", section: "Men's designer", price: "$79.99", keywords: ["shirt", "polo", "ralph lauren"] },
      { name: "Levi's 501 Jeans", aisle: "Floor 1", section: "Men's denim", price: "$59.99", keywords: ["jeans", "levis", "denim"] },
    ],
    "Beauty": [
      { name: "Clinique Moisturizer", aisle: "Floor 1", section: "Beauty counter", price: "$39.99", keywords: ["moisturizer", "clinique", "skincare"] },
      { name: "MAC Lipstick", aisle: "Floor 1", section: "MAC counter", price: "$21.00", keywords: ["lipstick", "mac", "makeup"] },
      { name: "Chanel No. 5 Perfume", aisle: "Floor 1", section: "Fragrance", price: "$105.00", keywords: ["perfume", "chanel", "fragrance"] },
    ],
    "Home": [
      { name: "Hotel Collection Sheets", aisle: "Floor 3", section: "Bedding", price: "$149.99", keywords: ["sheets", "bedding"] },
      { name: "KitchenAid Stand Mixer", aisle: "Floor 3", section: "Kitchen", price: "$379.99", keywords: ["mixer", "kitchenaid", "kitchen"] },
    ],
  },
  
  homedepot: {
    "Tools": [
      { name: "DeWalt Drill Set", aisle: "A10", section: "Power tools", price: "$149.00", keywords: ["drill", "dewalt", "power tools"] },
      { name: "Milwaukee Tool Set", aisle: "A12", section: "Hand tools", price: "$199.00", keywords: ["tools", "milwaukee"] },
      { name: "Stanley Tape Measure", aisle: "A8", section: "Measuring tools", price: "$12.99", keywords: ["tape measure", "stanley"] },
    ],
    "Lumber": [
      { name: "2x4x8 Pine Board", aisle: "Lumber Yard", section: "Dimensional lumber", price: "$5.99", keywords: ["lumber", "wood", "2x4"] },
      { name: "Plywood Sheet (4x8)", aisle: "Lumber Yard", section: "Sheet goods", price: "$42.99", keywords: ["plywood", "wood"] },
    ],
    "Paint": [
      { name: "Behr Premium Paint", aisle: "Paint Dept", section: "Interior paint", price: "$38.99/gal", keywords: ["paint", "behr", "interior"] },
      { name: "Paint Brushes Set", aisle: "Paint Dept", section: "Accessories", price: "$14.99", keywords: ["brushes", "paint"] },
    ],
    "Plumbing": [
      { name: "Delta Faucet", aisle: "K5", section: "Kitchen fixtures", price: "$179.00", keywords: ["faucet", "delta", "kitchen"] },
      { name: "PVC Pipe (10ft)", aisle: "P3", section: "Pipes", price: "$4.99", keywords: ["pvc", "pipe", "plumbing"] },
    ],
    "Garden": [
      { name: "Miracle-Gro Soil", aisle: "Garden Center", section: "Soil & mulch", price: "$12.99", keywords: ["soil", "miracle gro", "garden"] },
      { name: "Tomato Plants (4-pack)", aisle: "Garden Center", section: "Vegetables", price: "$8.99", keywords: ["tomato", "plants", "vegetables"] },
    ],
  },
  
  wholefoods: {
    "Produce": [
      { name: "Organic Avocados", aisle: "Produce", section: "Front entrance", price: "$2.49 each", keywords: ["avocado", "organic"] },
      { name: "Organic Bananas", aisle: "Produce", section: "Fruit section", price: "$0.99/lb", keywords: ["bananas", "organic", "fruit"] },
      { name: "Organic Baby Spinach", aisle: "Produce", section: "Leafy greens", price: "$5.99", keywords: ["spinach", "organic", "salad"] },
    ],
    "Meat": [
      { name: "Grass-Fed Ground Beef", aisle: "Meat Counter", section: "Beef section", price: "$8.99/lb", keywords: ["beef", "grass fed", "meat"] },
      { name: "Organic Chicken Breast", aisle: "Meat Counter", section: "Poultry", price: "$9.99/lb", keywords: ["chicken", "organic", "poultry"] },
    ],
    "Bakery": [
      { name: "Sourdough Bread", aisle: "Bakery", section: "Artisan breads", price: "$5.99", keywords: ["bread", "sourdough"] },
      { name: "Croissants (4-pack)", aisle: "Bakery", section: "Pastries", price: "$6.99", keywords: ["croissants", "pastry"] },
    ],
    "Wellness": [
      { name: "365 Multivitamins", aisle: "Wellness", section: "Vitamins aisle", price: "$19.99", keywords: ["vitamins", "supplements"] },
      { name: "Dr. Bronner's Soap", aisle: "Wellness", section: "Body care", price: "$11.99", keywords: ["soap", "dr bronners", "organic"] },
    ],
  },
  
  bestbuy: {
    "Computers": [
      { name: "MacBook Pro 14\"", aisle: "Apple Shop", section: "Mac section", price: "$1,999", keywords: ["macbook", "laptop", "apple"] },
      { name: "Dell XPS 15", aisle: "PC Laptops", section: "Premium laptops", price: "$1,299", keywords: ["dell", "xps", "laptop"] },
      { name: "iPad Pro 12.9\"", aisle: "Apple Shop", section: "iPad section", price: "$1,099", keywords: ["ipad", "apple", "tablet"] },
    ],
    "TVs": [
      { name: "LG 65\" OLED TV", aisle: "TV Wall", section: "Premium TVs", price: "$1,499", keywords: ["lg", "oled", "tv"] },
      { name: "Samsung 55\" QLED", aisle: "TV Wall", section: "Samsung section", price: "$799", keywords: ["samsung", "qled", "tv"] },
    ],
    "Audio": [
      { name: "Sony WH-1000XM5", aisle: "Headphones", section: "Premium audio", price: "$349", keywords: ["sony", "headphones", "wireless"] },
      { name: "Sonos Soundbar", aisle: "Home Audio", section: "Soundbars", price: "$449", keywords: ["sonos", "soundbar", "speaker"] },
    ],
    "Gaming": [
      { name: "PlayStation 5", aisle: "Gaming", section: "Consoles", price: "$499", keywords: ["ps5", "playstation", "gaming"] },
      { name: "Xbox Series X", aisle: "Gaming", section: "Consoles", price: "$499", keywords: ["xbox", "microsoft", "gaming"] },
    ],
    "Phones": [
      { name: "iPhone 15 Pro", aisle: "Mobile", section: "Apple section", price: "$999", keywords: ["iphone", "apple", "phone"] },
      { name: "Samsung Galaxy S24", aisle: "Mobile", section: "Samsung section", price: "$899", keywords: ["samsung", "galaxy", "phone"] },
    ],
  },
  
  kroger: {
    "Produce": [
      { name: "Bananas", aisle: "Produce", section: "Front of store", price: "$0.59/lb", keywords: ["bananas", "fruit"] },
      { name: "Apples (bag)", aisle: "Produce", section: "Fruit section", price: "$4.99", keywords: ["apples", "fruit"] },
      { name: "Baby Carrots", aisle: "Produce", section: "Vegetables", price: "$2.49", keywords: ["carrots", "vegetables"] },
    ],
    "Meat": [
      { name: "Ground Beef 80/20", aisle: "Meat Dept", section: "Beef cooler", price: "$5.99/lb", keywords: ["beef", "ground beef"] },
      { name: "Boneless Chicken", aisle: "Meat Dept", section: "Poultry cooler", price: "$3.99/lb", keywords: ["chicken", "poultry"] },
    ],
    "Dairy": [
      { name: "Kroger Milk (gallon)", aisle: "Dairy", section: "Back wall", price: "$3.49", keywords: ["milk", "dairy"] },
      { name: "Kroger Cheese Slices", aisle: "Dairy", section: "Cheese section", price: "$2.99", keywords: ["cheese", "dairy"] },
    ],
    "Bakery": [
      { name: "Fresh Baked Bread", aisle: "Bakery", section: "Bread wall", price: "$2.99", keywords: ["bread", "bakery"] },
      { name: "Donuts (dozen)", aisle: "Bakery", section: "Donut case", price: "$5.99", keywords: ["donuts", "bakery"] },
    ],
    "Frozen": [
      { name: "Kroger Ice Cream", aisle: "Frozen", section: "Ice cream aisle", price: "$3.99", keywords: ["ice cream", "frozen"] },
      { name: "DiGiorno Pizza", aisle: "Frozen", section: "Pizza section", price: "$6.99", keywords: ["pizza", "frozen"] },
    ],
  },
};

// Get store layout description
export function getStoreLayout(storeId) {
  const layouts = {
    target: `
TARGET STORE LAYOUT:
- Entrance at front, checkout lanes immediately inside
- Grocery (A1-A12): Left side of store
- Health & Beauty (B1-B6): Center-left
- Household (C1-C5): Center
- Electronics (E1-E4): Center-right
- Home (H1-H4): Right side
- Baby & Kids (K1-K6): Back left
- Guest Services: Front near entrance`,

    costco: `
COSTCO WAREHOUSE LAYOUT:
- Entrance requires membership card
- TVs and Electronics: First area after entrance (left)
- Seasonal items: Front center
- Grocery & Dry Goods: Center aisles (labeled by aisle number)
- Refrigerated/Frozen: Back wall
- Meat & Deli: Back right corner
- Bakery: Back left corner
- Pharmacy: Typically back corner
- Checkout: Front of store`,

    walmart: `
WALMART STORE LAYOUT:
- Main entrance leads to seasonal/promotional area
- Grocery: One side of store (usually right)
- Electronics: Front center-left area
- Home & Furniture: Back of store
- Clothing: Center of store
- Pharmacy: Back corner
- Garden Center: Side entrance
- Checkout: Front of store`,

    macys: `
MACY'S DEPARTMENT STORE LAYOUT:
- Floor 1: Beauty, Handbags, Jewelry, Men's
- Floor 2: Women's Clothing, Shoes
- Floor 3: Home, Kids, Furniture
- Beauty counters: Main floor near entrance
- Fitting rooms: Throughout each floor
- Customer Service: Near main entrance`,

    homedepot: `
HOME DEPOT LAYOUT:
- Entrance leads to seasonal/promotional items
- Tool Rental: Near entrance
- Lumber Yard: Back of store / outside
- Paint Department: Usually one side
- Plumbing & Electrical: Center aisles
- Garden Center: Separate entrance on side
- Pro Desk: Near entrance for contractors
- Checkout: Front of store`,

    wholefoods: `
WHOLE FOODS LAYOUT:
- Produce: Front of store at entrance
- Bakery: Usually near produce
- Meat & Seafood Counter: Back of store
- Deli & Prepared Foods: Center or side
- Dairy & Eggs: Back wall (refrigerated)
- Frozen: Back aisle
- Wellness/Supplements: Designated aisle
- Checkout: Front of store`,

    bestbuy: `
BEST BUY LAYOUT:
- Apple Shop: Prominent area near entrance
- TV Wall: Large display area
- Computers: Center of store
- Mobile/Phones: Dedicated section with carrier reps
- Gaming: Usually near computers
- Appliances: Back or side of store
- Geek Squad: Service counter
- Checkout: Front of store`,

    kroger: `
KROGER LAYOUT:
- Produce: Front of store at entrance
- Bakery & Deli: Side of produce area
- Meat & Seafood: Back wall
- Dairy: Back wall (refrigerated)
- Frozen Foods: Aisles in center
- Pharmacy: Corner of store
- Checkout: Front of store
- Pickup: Designated parking spots outside`,
  };
  
  return layouts[storeId] || 'Store layout information not available.';
}

// Legacy export for backward compatibility
export const storeData = storeInventory.target;
