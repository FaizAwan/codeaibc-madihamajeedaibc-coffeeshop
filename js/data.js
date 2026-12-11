/* ============================================================
   CodeAIBC Coffee — static product catalogue and settings
   img() and findProduct() keep the same names used by the pages.
   ============================================================ */

/* Build a Unsplash image URL at a fixed size */
function img(id, w = 800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

/* Photo ids used across the catalogue (all royalty-free Unsplash photos) */
const PHOTOS = {
  espresso: "photo-1510707577719-ae7c14805e3a",
  latte: "photo-1561882468-9110e03e0f78",
  cappuccino: "photo-1572442388796-11668a67e53d",
  cold: "photo-1517701604599-bb29b565090c",
  pastry: "photo-1555507036-ab1f4038808a",
  cake: "photo-1563729784474-d77dbb933a9e",
  matcha: "photo-1515823064-d6e0c04616a7",
  tea: "photo-1576092768241-dec231879fc3",
  juice: "photo-1600271886742-f049cd451bba",
  hero: "photo-1495474472287-4d71bcdd2085",
  roast: "photo-1447933601403-0c6688de566e",
  beans: "photo-1559056199-641a0ac8b55e",
  cafe: "photo-1554118811-1e0d58224f24",
  brunch: "photo-1504754524776-8f4f37790ca0"
};

/* Categories shown on the menu */
const CATEGORIES = [
  { id: "hot", name: "Hot Coffee" },
  { id: "cold", name: "Cold Coffee" },
  { id: "specialty", name: "Specialty Drinks" },
  { id: "nocoffee", name: "Non-Coffee" },
  { id: "food", name: "Food & Desserts" }
];

/* Base price in PKR. Sizes add to the base price. */
const SIZE_PRICES = { small: 0, medium: 80, large: 160 };
const MILK_PRICES = { whole: 0, oat: 120, almond: 120, soy: 100 };
const EXTRA_SHOT_PRICE = 150;
const FLAVOUR_PRICE = 60;

/* Product catalogue */
const PRODUCTS = [
  { id: "espresso", name: "Espresso", cat: "hot", price: 390, img: img(PHOTOS.espresso), rating: 4.8, reviews: 212, bestseller: true, desc: "A bold, concentrated shot pulled from our signature dark-roast blend. Rich crema, deep chocolate notes." },
  { id: "double-espresso", name: "Double Espresso", cat: "hot", price: 490, img: img(PHOTOS.espresso), rating: 4.7, reviews: 96, desc: "Two shots of our house espresso for a stronger, longer finish." },
  { id: "americano", name: "Americano", cat: "hot", price: 420, img: img(PHOTOS.roast), rating: 4.6, reviews: 143, desc: "Espresso lengthened with hot water for a clean, smooth cup." },
  { id: "cappuccino", name: "Cappuccino", cat: "hot", price: 590, img: img(PHOTOS.cappuccino), rating: 4.9, reviews: 301, bestseller: true, desc: "Equal parts espresso, steamed milk and velvety micro-foam." },
  { id: "cafe-latte", name: "Café Latte", cat: "hot", price: 620, img: img(PHOTOS.latte), rating: 4.8, reviews: 260, bestseller: true, desc: "Smooth espresso balanced with silky steamed milk." },
  { id: "flat-white", name: "Flat White", cat: "hot", price: 610, img: img(PHOTOS.latte), rating: 4.7, reviews: 120, desc: "A double ristretto with micro-textured milk for a velvety finish." },
  { id: "mocha", name: "Mocha", cat: "hot", price: 650, img: img(PHOTOS.cappuccino), rating: 4.6, reviews: 175, desc: "Espresso, dark chocolate and steamed milk, topped with cream." },
  { id: "caramel-macchiato", name: "Caramel Macchiato", cat: "hot", price: 680, img: img(PHOTOS.latte), rating: 4.8, reviews: 189, desc: "Vanilla, steamed milk, espresso and a caramel drizzle." },
  { id: "spanish-latte", name: "Spanish Latte", cat: "hot", price: 660, img: img(PHOTOS.latte), rating: 4.7, reviews: 134, desc: "Sweetened condensed milk meets espresso for a creamy, indulgent cup." },
  { id: "vanilla-latte", name: "Vanilla Latte", cat: "hot", price: 640, img: img(PHOTOS.latte), rating: 4.6, reviews: 98, desc: "Espresso and steamed milk sweetened with house vanilla syrup." },

  { id: "iced-americano", name: "Iced Americano", cat: "cold", price: 450, img: img(PHOTOS.cold), rating: 4.6, reviews: 110, desc: "Chilled espresso over ice and water. Crisp and refreshing." },
  { id: "iced-latte", name: "Iced Latte", cat: "cold", price: 640, img: img(PHOTOS.cold), rating: 4.8, reviews: 230, bestseller: true, desc: "Espresso poured over milk and ice for a smooth, cool latte." },
  { id: "iced-spanish-latte", name: "Iced Spanish Latte", cat: "cold", price: 690, img: img(PHOTOS.cold), rating: 4.7, reviews: 90, desc: "Our Spanish latte served chilled over ice." },
  { id: "iced-mocha", name: "Iced Mocha", cat: "cold", price: 680, img: img(PHOTOS.cold), rating: 4.6, reviews: 84, desc: "Chocolate, espresso and milk over ice, finished with whipped cream." },
  { id: "cold-brew", name: "Cold Brew", cat: "cold", price: 580, img: img(PHOTOS.roast), rating: 4.9, reviews: 167, bestseller: true, desc: "Slow-steeped for 18 hours for a naturally sweet, low-acid brew." },
  { id: "iced-caramel-macchiato", name: "Iced Caramel Macchiato", cat: "cold", price: 710, img: img(PHOTOS.cold), rating: 4.7, reviews: 102, desc: "Layered vanilla, milk, espresso and caramel over ice." },
  { id: "frappuccino", name: "Frappuccino", cat: "cold", price: 750, img: img(PHOTOS.cold), rating: 4.5, reviews: 77, desc: "Blended coffee, ice and cream with a sweet caramel finish." },

  { id: "hazelnut-latte", name: "Hazelnut Latte", cat: "specialty", price: 690, img: img(PHOTOS.latte), rating: 4.7, reviews: 88, desc: "Roasted hazelnut syrup folded into our signature latte." },
  { id: "brown-sugar-latte", name: "Brown Sugar Latte", cat: "specialty", price: 690, img: img(PHOTOS.latte), rating: 4.8, reviews: 141, desc: "Slow-melted brown sugar syrup and espresso with cold-foam topping." },
  { id: "pistachio-latte", name: "Pistachio Latte", cat: "specialty", price: 720, img: img(PHOTOS.latte), rating: 4.6, reviews: 64, desc: "Toasted pistachio paste, espresso and steamed milk." },
  { id: "signature-house-coffee", name: "Signature House Coffee", cat: "specialty", price: 620, img: img(PHOTOS.roast), rating: 5.0, reviews: 255, bestseller: true, desc: "Our secret single-origin blend with notes of cocoa, orange and toffee." },
  { id: "honey-cinnamon-latte", name: "Honey Cinnamon Latte", cat: "specialty", price: 670, img: img(PHOTOS.latte), rating: 4.7, reviews: 79, desc: "Wildflower honey and cinnamon warmed into a creamy latte." },

  { id: "matcha-latte", name: "Matcha Latte", cat: "nocoffee", price: 650, img: img(PHOTOS.matcha), rating: 4.6, reviews: 120, desc: "Ceremonial-grade matcha whisked with steamed milk." },
  { id: "hot-chocolate", name: "Hot Chocolate", cat: "nocoffee", price: 560, img: img(PHOTOS.cafe), rating: 4.7, reviews: 99, desc: "Belgian dark chocolate, steamed milk and marshmallows." },
  { id: "iced-chocolate", name: "Iced Chocolate", cat: "nocoffee", price: 600, img: img(PHOTOS.cold), rating: 4.6, reviews: 61, desc: "Chilled chocolate milk over ice with a cocoa dusting." },
  { id: "fresh-juices", name: "Fresh Juices", cat: "nocoffee", price: 490, img: img(PHOTOS.juice), rating: 4.5, reviews: 53, desc: "Cold-pressed seasonal fruit juice, made to order." },
  { id: "milkshakes", name: "Milkshakes", cat: "nocoffee", price: 580, img: img(PHOTOS.cold), rating: 4.6, reviews: 72, desc: "Thick hand-blended shakes in vanilla, chocolate or strawberry." },
  { id: "herbal-tea", name: "Herbal Tea", cat: "nocoffee", price: 380, img: img(PHOTOS.tea), rating: 4.4, reviews: 40, desc: "A selection of caffeine-free herbal infusions." },

  { id: "chocolate-brownies", name: "Chocolate Brownies", cat: "food", price: 420, img: img(PHOTOS.cake), rating: 4.8, reviews: 150, bestseller: true, desc: "Fudgy dark chocolate brownie with a crisp top." },
  { id: "croissants", name: "Croissants", cat: "food", price: 360, img: img(PHOTOS.pastry), rating: 4.7, reviews: 133, desc: "Buttery, flaky, baked fresh every morning." },
  { id: "cheesecake", name: "Cheesecake", cat: "food", price: 550, img: img(PHOTOS.cake), rating: 4.7, reviews: 110, desc: "Creamy New York-style slice with a biscuit base." },
  { id: "chocolate-cookies", name: "Chocolate Cookies", cat: "food", price: 280, img: img(PHOTOS.pastry), rating: 4.5, reviews: 74, desc: "Soft-baked cookies loaded with chocolate chunks." },
  { id: "cinnamon-rolls", name: "Cinnamon Rolls", cat: "food", price: 450, img: img(PHOTOS.pastry), rating: 4.8, reviews: 118, desc: "Swirled cinnamon sugar with a cream-cheese glaze." },
  { id: "sandwiches", name: "Sandwiches", cat: "food", price: 690, img: img(PHOTOS.brunch), rating: 4.5, reviews: 63, desc: "Freshly made on artisan bread with seasonal fillings." },
  { id: "waffles", name: "Waffles", cat: "food", price: 620, img: img(PHOTOS.brunch), rating: 4.6, reviews: 92, desc: "Crisp Belgian waffles with maple syrup and berries." },
  { id: "muffins", name: "Muffins", cat: "food", price: 340, img: img(PHOTOS.cake), rating: 4.5, reviews: 58, desc: "Morning muffins in blueberry, banana or double chocolate." }
];

/* Coupon codes. type: "percent" or "flat" (PKR) */
const COUPONS = {
  WELCOME10: { type: "percent", value: 10, label: "10% off your order" },
  COFFEE100: { type: "flat", value: 100, label: "PKR 100 off" },
  CLUB20: { type: "percent", value: 20, label: "20% Coffee Club discount" }
};

/* Delivery and pickup settings */
const DELIVERY = { fee: 150, freeAbove: 3000 };

/* Table reservation settings */
const RESERVATION = {
  openHour: 8,
  closeHour: 22,
  slotMinutes: 30,
  tables: { indoor: 8, outdoor: 4 },
  maxGuests: 8
};

/* Loyalty: points per PKR spent and redemption value */
const LOYALTY = {
  pointsPerRupee: 0.02,
  redeemPoints: 100,
  levels: [
    { name: "Bronze", min: 0 },
    { name: "Silver", min: 1000 },
    { name: "Gold", min: 3000 }
  ]
};

/* Find a product by its id */
function findProduct(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}