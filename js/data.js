// Shared product catalogue, prices are in PKR.
// Each product has: id, name, category, desc, price, image, rating, reviews, bestseller, sizes, flavours.
const CATEGORIES = [
  { key: "hot", label: "Hot Coffee" },
  { key: "cold", label: "Cold Coffee" },
  { key: "specialty", label: "Specialty Drinks" },
  { key: "non-coffee", label: "Non-Coffee" },
  { key: "food", label: "Food & Desserts" }
];

const SIZES = {
  small: { label: "Small", add: 0 },
  medium: { label: "Medium", add: 120 },
  large: { label: "Large", add: 240 }
};

const MILK_OPTIONS = [
  { key: "whole", label: "Whole Milk", add: 0 },
  { key: "oat", label: "Oat Milk", add: 180 },
  { key: "almond", label: "Almond Milk", add: 180 },
  { key: "soy", label: "Soy Milk", add: 120 },
  { key: "none", label: "No Milk", add: -60 }
];

const SUGAR_LEVELS = ["No Sugar", "Less Sugar", "Regular", "Extra Sweet"];
const FLAVOURS = [
  { key: "none", label: "None", add: 0 },
  { key: "vanilla", label: "Vanilla", add: 60 },
  { key: "caramel", label: "Caramel", add: 60 },
  { key: "hazelnut", label: "Hazelnut", add: 80 }
];

const EXTRA_SHOT_PRICE = 150;

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const PRODUCTS = [
  // Hot coffee
  { id: "espresso", name: "Espresso", category: "hot", desc: "A bold, concentrated shot with rich crema and deep caramel notes.", price: 380, image: img("photo-1510707577719-ae7c14805e3a"), rating: 4.8, reviews: 212, bestseller: true, iced: false, sizes: false },
  { id: "double-espresso", name: "Double Espresso", category: "hot", desc: "Two shots of our house espresso for an intense, energising kick.", price: 480, image: img("photo-1579992357154-faf4bde95b3d"), rating: 4.7, reviews: 98, iced: false, sizes: false },
  { id: "americano", name: "Americano", category: "hot", desc: "Espresso diluted with hot water for a smooth, clean cup.", price: 420, image: img("photo-1521302080334-4bebac2763a6"), rating: 4.6, reviews: 140, iced: true, sizes: true },
  { id: "cappuccino", name: "Cappuccino", category: "hot", desc: "Equal parts espresso, steamed milk and velvety foam.", price: 560, image: img("photo-1572442388796-11668a67e53d"), rating: 4.9, reviews: 340, bestseller: true, iced: false, sizes: true },
  { id: "cafe-latte", name: "Café Latte", category: "hot", desc: "Silky steamed milk poured over a double shot of espresso.", price: 580, image: img("photo-1561047029-3000c68339ca"), rating: 4.8, reviews: 290, bestseller: true, iced: true, sizes: true },
  { id: "flat-white", name: "Flat White", category: "hot", desc: "Micro-foam milk layered on a ristretto for a velvety texture.", price: 540, image: img("photo-1577968897966-3d4325b36b61"), rating: 4.7, reviews: 110, iced: false, sizes: true },
  { id: "mocha", name: "Mocha", category: "hot", desc: "Espresso, dark chocolate and steamed milk, topped with cream.", price: 620, image: img("photo-1578314675249-a6910f80cc4e"), rating: 4.7, reviews: 176, iced: true, sizes: true },
  { id: "caramel-macchiato", name: "Caramel Macchiato", category: "hot", desc: "Vanilla milk, espresso and a golden caramel drizzle.", price: 640, image: img("photo-1485808191679-5f86510681a2"), rating: 4.8, reviews: 201, bestseller: true, iced: true, sizes: true },
  { id: "spanish-latte", name: "Spanish Latte", category: "hot", desc: "Espresso with sweetened condensed milk for a creamy, rich taste.", price: 600, image: img("photo-1534778101976-62847782c213"), rating: 4.9, reviews: 260, iced: true, sizes: true },
  { id: "vanilla-latte", name: "Vanilla Latte", category: "hot", desc: "Smooth latte infused with real Madagascar vanilla syrup.", price: 590, image: img("photo-1570968915860-54d5c301fa9f"), rating: 4.6, reviews: 150, iced: true, sizes: true },

  // Cold coffee
  { id: "iced-americano", name: "Iced Americano", category: "cold", desc: "Chilled espresso over ice and cold water. Crisp and refreshing.", price: 430, image: img("photo-1517701604599-bb29b565090c"), rating: 4.6, reviews: 120, iced: true, sizes: true },
  { id: "iced-latte", name: "Iced Latte", category: "cold", desc: "Espresso, cold milk and ice in a tall, refreshing glass.", price: 560, image: img("photo-1461023058943-07fcbe16d735"), rating: 4.7, reviews: 230, bestseller: true, iced: true, sizes: true },
  { id: "iced-spanish-latte", name: "Iced Spanish Latte", category: "cold", desc: "Our Spanish latte served over ice for a sweet, creamy chill.", price: 620, image: img("photo-1517487881594-2787fef5ebf7"), rating: 4.8, reviews: 185, iced: true, sizes: true },
  { id: "iced-mocha", name: "Iced Mocha", category: "cold", desc: "Chocolate, espresso and cold milk over crushed ice.", price: 640, image: img("photo-1592663527359-cf6642f54cff"), rating: 4.7, reviews: 142, iced: true, sizes: true },
  { id: "cold-brew", name: "Cold Brew", category: "cold", desc: "Slow-steeped for 18 hours for a smooth, low-acid finish.", price: 520, image: img("photo-1499638673689-79a0b5115d87"), rating: 4.9, reviews: 310, bestseller: true, iced: true, sizes: true },
  { id: "iced-caramel-macchiato", name: "Iced Caramel Macchiato", category: "cold", desc: "Layers of vanilla, milk, espresso and caramel over ice.", price: 660, image: img("photo-1579888944880-d98341245702"), rating: 4.8, reviews: 198, iced: true, sizes: true },
  { id: "frappuccino", name: "Frappuccino", category: "cold", desc: "Blended coffee, ice and cream topped with whipped cream.", price: 690, image: img("photo-1572490122747-3968b75cc699"), rating: 4.7, reviews: 165, iced: true, sizes: true },

  // Specialty
  { id: "hazelnut-latte", name: "Hazelnut Latte", category: "specialty", desc: "Roasted hazelnut syrup folded into our signature latte.", price: 630, image: img("photo-1544787219-7f47ccb76574"), rating: 4.7, reviews: 112, iced: true, sizes: true },
  { id: "brown-sugar-latte", name: "Brown Sugar Latte", category: "specialty", desc: "Slow-cooked brown sugar syrup with milk and espresso.", price: 640, image: img("photo-1517256064527-09c73fc73e38"), rating: 4.8, reviews: 133, iced: true, sizes: true },
  { id: "pistachio-latte", name: "Pistachio Latte", category: "specialty", desc: "Nutty pistachio cream blended into a smooth espresso latte.", price: 680, image: img("photo-1559056199-641a0ac8b55e"), rating: 4.6, reviews: 88, iced: true, sizes: true },
  { id: "signature-house-coffee", name: "Signature House Coffee", category: "specialty", desc: "Our own blend with notes of dark chocolate, citrus and cocoa.", price: 500, image: img("photo-1447933601403-0c6688de566e"), rating: 4.9, reviews: 260, bestseller: true, iced: true, sizes: true },
  { id: "honey-cinnamon-latte", name: "Honey Cinnamon Latte", category: "specialty", desc: "Wildflower honey and a dusting of cinnamon in a warm latte.", price: 610, image: img("photo-1572286258217-215b1bfbc1d4"), rating: 4.7, reviews: 97, iced: false, sizes: true },

  // Non-coffee
  { id: "matcha-latte", name: "Matcha Latte", category: "non-coffee", desc: "Ceremonial-grade matcha whisked with steamed milk.", price: 620, image: img("photo-1515823064-d6e0c04616a7"), rating: 4.6, reviews: 124, iced: true, sizes: true },
  { id: "hot-chocolate", name: "Hot Chocolate", category: "non-coffee", desc: "Rich Belgian chocolate melted into creamy steamed milk.", price: 540, image: img("photo-1517578239113-b03992dcdd25"), rating: 4.7, reviews: 143, iced: false, sizes: true },
  { id: "iced-chocolate", name: "Iced Chocolate", category: "non-coffee", desc: "Chilled chocolate milk over ice with whipped cream.", price: 560, image: img("photo-1572490122747-3968b75cc699"), rating: 4.5, reviews: 77, iced: true, sizes: true },
  { id: "fresh-juices", name: "Fresh Juices", category: "non-coffee", desc: "Cold-pressed seasonal fruit juice, made to order.", price: 480, image: img("photo-1600271886742-f049cd451bba"), rating: 4.5, reviews: 64, iced: true, sizes: true },
  { id: "milkshakes", name: "Milkshakes", category: "non-coffee", desc: "Thick hand-blended shakes in vanilla, chocolate or strawberry.", price: 590, image: img("photo-1572490122747-3968b75cc699"), rating: 4.6, reviews: 109, iced: true, sizes: true },
  { id: "herbal-tea", name: "Herbal Tea", category: "non-coffee", desc: "A calming blend of chamomile, mint and lemongrass.", price: 380, image: img("photo-1564890369478-c89ca6d9cde9"), rating: 4.4, reviews: 56, iced: true, sizes: false },

  // Food & desserts
  { id: "chocolate-brownies", name: "Chocolate Brownies", category: "food", desc: "Fudgy dark chocolate brownie with a crisp top.", price: 350, image: img("photo-1606313564200-e75d5e30476c"), rating: 4.8, reviews: 201, bestseller: true, iced: false, sizes: false },
  { id: "croissants", name: "Croissants", category: "food", desc: "Flaky, buttery layers baked fresh every morning.", price: 320, image: img("photo-1555507036-ab1f4038808a"), rating: 4.7, reviews: 180, iced: false, sizes: false },
  { id: "cheesecake", name: "Cheesecake", category: "food", desc: "Creamy baked cheesecake on a crunchy biscuit base.", price: 520, image: img("photo-1533134242443-d4fd215305ad"), rating: 4.8, reviews: 166, iced: false, sizes: false },
  { id: "chocolate-cookies", name: "Chocolate Cookies", category: "food", desc: "Soft-centred cookies loaded with dark chocolate chunks.", price: 260, image: img("photo-1499636136210-6f4ee915583e"), rating: 4.6, reviews: 92, iced: false, sizes: false },
  { id: "cinnamon-rolls", name: "Cinnamon Rolls", category: "food", desc: "Warm spiral rolls with cinnamon sugar and cream cheese glaze.", price: 390, image: img("photo-1509365390695-33aee754301f"), rating: 4.8, reviews: 154, iced: false, sizes: false },
  { id: "sandwiches", name: "Sandwiches", category: "food", desc: "Toasted artisan bread with chicken, pesto and fresh greens.", price: 680, image: img("photo-1528735602780-2552fd46c7af"), rating: 4.5, reviews: 70, iced: false, sizes: false },
  { id: "waffles", name: "Waffles", category: "food", desc: "Golden Belgian waffles with maple syrup and berries.", price: 620, image: img("photo-1562376552-0d160a2f238d"), rating: 4.7, reviews: 118, iced: false, sizes: false },
  { id: "muffins", name: "Muffins", category: "food", desc: "Moist blueberry muffins with a golden sugar crust.", price: 300, image: img("photo-1607958996333-41aef7caefaa"), rating: 4.5, reviews: 83, iced: false, sizes: false }
];

// Each product ALSO gets a default stock level; admin can change it.
const DEFAULT_STOCK = 50;

const COUPONS = {
  WELCOME10: { type: "percent", value: 10, label: "10% off your order" },
  COFFEE200: { type: "flat", value: 200, label: "Rs. 200 off" },
  FREEDRINK: { type: "flat", value: 500, label: "Free drink worth Rs. 500" }
};

const DELIVERY = { fee: 250, freeAbove: 3000 };
const TAX_RATE = 0.0; // no tax applied in demo

const RESERVATION_SETTINGS = {
  tables: { indoor: 8, outdoor: 4 },
  seatsPerTable: 4,
  openHour: 9,
  closeHour: 22,
  slotMinutes: 60
};

const ORDER_STATUSES = ["Pending", "Accepted", "Preparing", "Ready for Pickup", "Out for Delivery", "Delivered", "Cancelled"];

const TIERS = [
  { name: "Bronze", min: 0, perk: "1 point per Rs. 100" },
  { name: "Silver", min: 500, perk: "1.25 points per Rs. 100" },
  { name: "Gold", min: 1500, perk: "1.5 points per Rs. 100 + 5% off" }
];