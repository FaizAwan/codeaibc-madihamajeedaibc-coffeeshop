/* Product catalogue and shared helpers.
   Keep function names img() and findProduct() stable: many pages call them. */

// Build a path to an image in /images (relative, so it works in a sub-folder).
function img(name) {
  return `images/${name}`;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea" },
  { id: "cold", label: "Cold Drinks" },
  { id: "bakery", label: "Bakery" },
  { id: "meals", label: "Meals" },
  { id: "desserts", label: "Desserts" }
];

// Prices are in PKR.
const PRODUCTS = [
  // Coffee
  { id: "c1", name: "Espresso", category: "coffee", price: 350, image: img("espresso.jpg"), desc: "A bold double shot with a rich crema.", tags: ["hot"], rating: 4.8 },
  { id: "c2", name: "Cappuccino", category: "coffee", price: 480, image: img("cappuccino.jpg"), desc: "Equal parts espresso, steamed milk and foam.", tags: ["hot", "bestseller"], rating: 4.9 },
  { id: "c3", name: "Caffe Latte", category: "coffee", price: 520, image: img("latte.jpg"), desc: "Smooth espresso with velvety steamed milk.", tags: ["hot"], rating: 4.7 },
  { id: "c4", name: "Flat White", category: "coffee", price: 500, image: img("flat-white.jpg"), desc: "Micro-foamed milk over a double ristretto.", tags: ["hot"], rating: 4.6 },
  { id: "c5", name: "Mocha", category: "coffee", price: 560, image: img("mocha.jpg"), desc: "Espresso, dark chocolate and steamed milk.", tags: ["hot", "sweet"], rating: 4.7 },
  { id: "c6", name: "Iced Caramel Macchiato", category: "coffee", price: 590, image: img("iced-macchiato.jpg"), desc: "Vanilla milk, espresso and caramel drizzle over ice.", tags: ["cold", "sweet"], rating: 4.8 },
  { id: "c7", name: "Cold Brew", category: "coffee", price: 540, image: img("cold-brew.jpg"), desc: "Slow-steeped for 18 hours, smooth and low in acid.", tags: ["cold"], rating: 4.6 },

  // Tea
  { id: "t1", name: "Karak Chai", category: "tea", price: 180, image: img("karak-chai.jpg"), desc: "Strong spiced milk tea, brewed the traditional way.", tags: ["hot", "bestseller"], rating: 4.9 },
  { id: "t2", name: "Green Tea", category: "tea", price: 220, image: img("green-tea.jpg"), desc: "Light, fresh and naturally antioxidant-rich.", tags: ["hot"], rating: 4.5 },
  { id: "t3", name: "Masala Chai", category: "tea", price: 200, image: img("masala-chai.jpg"), desc: "Black tea simmered with cardamom, ginger and cinnamon.", tags: ["hot"], rating: 4.7 },
  { id: "t4", name: "Chamomile Infusion", category: "tea", price: 240, image: img("chamomile.jpg"), desc: "A calming floral infusion, caffeine-free.", tags: ["hot"], rating: 4.4 },
  { id: "t5", name: "Peach Iced Tea", category: "tea", price: 260, image: img("peach-iced-tea.jpg"), desc: "Black tea with fresh peach and a hint of mint.", tags: ["cold"], rating: 4.6 },

  // Cold drinks
  { id: "d1", name: "Fresh Lemonade", category: "cold", price: 250, image: img("lemonade.jpg"), desc: "Freshly squeezed lemons with mint and honey.", tags: ["cold"], rating: 4.5 },
  { id: "d2", name: "Mango Smoothie", category: "cold", price: 420, image: img("mango-smoothie.jpg"), desc: "Ripe Sindhri mango blended with yoghurt.", tags: ["cold", "bestseller"], rating: 4.8 },
  { id: "d3", name: "Strawberry Milkshake", category: "cold", price: 450, image: img("strawberry-shake.jpg"), desc: "Thick and creamy, made with real strawberries.", tags: ["cold", "sweet"], rating: 4.7 },
  { id: "d4", name: "Sparkling Water", category: "cold", price: 150, image: img("sparkling-water.jpg"), desc: "Chilled and crisp, with a squeeze of lime.", tags: ["cold"], rating: 4.2 },

  // Bakery
  { id: "b1", name: "Butter Croissant", category: "bakery", price: 280, image: img("croissant.jpg"), desc: "Flaky, golden and baked fresh every morning.", tags: ["bestseller"], rating: 4.8 },
  { id: "b2", name: "Chocolate Muffin", category: "bakery", price: 260, image: img("muffin.jpg"), desc: "Moist muffin packed with dark chocolate chunks.", tags: ["sweet"], rating: 4.6 },
  { id: "b3", name: "Cinnamon Roll", category: "bakery", price: 300, image: img("cinnamon-roll.jpg"), desc: "Soft roll with cinnamon sugar and cream cheese glaze.", tags: ["sweet"], rating: 4.7 },
  { id: "b4", name: "Almond Croissant", category: "bakery", price: 340, image: img("almond-croissant.jpg"), desc: "Filled with almond cream and toasted almonds.", tags: [], rating: 4.6 },

  // Meals
  { id: "m1", name: "Chicken Club Sandwich", category: "meals", price: 690, image: img("club-sandwich.jpg"), desc: "Grilled chicken, bacon, egg and fresh vegetables.", tags: ["bestseller"], rating: 4.7 },
  { id: "m2", name: "Caesar Salad", category: "meals", price: 620, image: img("caesar-salad.jpg"), desc: "Crisp romaine, parmesan, croutons and Caesar dressing.", tags: [], rating: 4.5 },
  { id: "m3", name: "Beef Burger", category: "meals", price: 780, image: img("burger.jpg"), desc: "Juicy beef patty, cheddar, pickles and house sauce.", tags: ["bestseller"], rating: 4.8 },
  { id: "m4", name: "Veg Wrap", category: "meals", price: 560, image: img("veg-wrap.jpg"), desc: "Grilled vegetables and hummus in a soft tortilla.", tags: ["vegetarian"], rating: 4.4 },
  { id: "m5", name: "Pasta Alfredo", category: "meals", price: 850, image: img("pasta-alfredo.jpg"), desc: "Fettuccine in a creamy parmesan sauce.", tags: ["vegetarian"], rating: 4.6 },

  // Desserts
  { id: "s1", name: "Tiramisu", category: "desserts", price: 480, image: img("tiramisu.jpg"), desc: "Espresso-soaked ladyfingers with mascarpone cream.", tags: ["sweet", "bestseller"], rating: 4.9 },
  { id: "s2", name: "New York Cheesecake", category: "desserts", price: 520, image: img("cheesecake.jpg"), desc: "Rich, creamy and baked on a buttery biscuit base.", tags: ["sweet"], rating: 4.8 },
  { id: "s3", name: "Brownie Sundae", category: "desserts", price: 460, image: img("brownie-sundae.jpg"), desc: "Warm brownie, vanilla ice cream and chocolate sauce.", tags: ["sweet"], rating: 4.7 },
  { id: "s4", name: "Lemon Tart", category: "desserts", price: 400, image: img("lemon-tart.jpg"), desc: "Tangy lemon curd in a crisp pastry shell.", tags: ["sweet"], rating: 4.5 }
];

// Find one product by id. Returns undefined when not found.
function findProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}