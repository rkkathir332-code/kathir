// Indian Snacks & Foods Supermarket Database
const products = [
  {
    id: 1,
    name: "Classic Chicken Fried Rice",
    category: "Main Course",
    price: 180,
    description: "Fragrant basmati rice stir-fried in a high-heat wok with tender chicken shreds, farm-fresh eggs, chopped spring onions, carrots, and aromatic spices.",
    ingredients: "Basmati Rice, Chicken Breast, Eggs, Spring Onion, Carrot, Garlic, Soy Sauce, White Pepper, Sesame Oil.",
    storage: "Consume hot. If storing, keep refrigerated at 4°C and reheat thoroughly before consumption.",
    color: "#ff9f1c",
    image: "https://images.pexels.com/photos/7758253/pexels-photo-7758253.jpeg"
  },
  {
    id: 2,
    name: "Chicken Hakka Noodles",
    category: "Main Course",
    price: 170,
    description: "Wok-tossed thin noodles cooked with succulent spiced chicken chunks, crisp bell peppers, shredded cabbage, carrots, and a splash of savoury sauces.",
    ingredients: "Wheat Noodles, Chicken, Bell Peppers, Cabbage, Carrot, Ginger, Garlic, Soy Sauce, Chili Sauce.",
    storage: "Serve warm. Store in airtight container below 5°C and consume within 24 hours.",
    color: "#ffc247",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Ghee Roast Dosai",
    category: "Tiffin & Snacks",
    price: 90,
    description: "Super-crispy, golden paper-thin fermented rice and lentil crepe, generously drizzled with aromatic pure cow ghee. Served with sambar and three varieties of chutneys.",
    ingredients: "Rice, Black Gram (Urad Dal), Pure Cow Ghee, Fenugreek Seeds, Salt.",
    storage: "Best enjoyed fresh and hot straight off the tawa. Do not store.",
    color: "#e71d36",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Soft Steamed Idli (3 Pcs)",
    category: "Tiffin & Snacks",
    price: 60,
    description: "Fluffy, pillow-soft steamed savory cakes prepared from a perfectly fermented parboiled rice and black lentil batter. Served with spicy sambar and coconut chutney.",
    ingredients: "Idli Rice, Whole Black Gram (Urad Dal), Fenugreek Seeds, Salt.",
    storage: "Serve hot. Keep in insulated container. Consume within 12 hours of preparation.",
    color: "#2ec4b6",
    image: "https://images.pexels.com/photos/31199041/pexels-photo-31199041.jpeg"
  },
  {
    id: 5,
    name: "Malabar Parotta (2 Pcs)",
    category: "Tiffin & Snacks",
    price: 70,
    description: "Multi-layered flatbread made of refined flour, kneaded with milk and ghee, pleated and iron-griddled to flaky, crispy perfection. Best paired with spicy salna.",
    ingredients: "Refined Wheat Flour (Maida), Milk, Egg, Sugar, Ghee, Oil, Salt.",
    storage: "Keep wrapped in aluminum foil to retain soft texture. Reheat on tawa before serving.",
    color: "#01baef",
    image: "https://www.crazymasalafood.com/wp-content/images/malabar_parotta-1.jpg"
  },
  {
    id: 6,
    name: "String Hoppers (Idiyappam - 4 Pcs) with mutton paya",
    category: "Tiffin & Snacks",
    price: 80,
    description: "Traditional steamed rice string hoppers, presenting a delicate lace-like pattern. Extremely soft and served alongside sweet coconut milk or spicy vegetable salna.",
    ingredients: "Rice Flour, Hot Water, Salt, Fresh Grated Coconut.",
    storage: "Serve warm. Keep covered in a container to prevent drying. Consume within 12 hours.",
    color: "#ff7b00",
    image: "https://i.ytimg.com/vi/aBfS1pkDuTo/sddefault.jpg"
  },
  {
    id: 7,
    name: "Fluffy Coconut Appam (2 Pcs)",
    category: "Tiffin & Snacks",
    price: 80,
    description: "Bowl-shaped thin crepes made of fermented rice batter and fresh coconut milk, with a soft spongy center and crispy paper-thin edges. Best served with sweet coconut milk.",
    ingredients: "Raw Rice, Cooked Rice, Yeast, Coconut Milk, Sugar, Salt.",
    storage: "Consume immediately after preparation for the best texture and crispy borders.",
    color: "#9b5de5",
    image: "https://images.pexels.com/photos/9557674/pexels-photo-9557674.jpeg"
  },
  {
    id: 8,
    name: "Traditional Rava Upma (Oppuma)",
    category: "Tiffin & Snacks",
    price: 65,
    description: "Savory breakfast pudding made of roasted semolina cooked with seasoned mustard seeds, green chilies, ginger, curry leaves, and crunchy split cashews.",
    ingredients: "Semolina (Rava), Mustard Seeds, Bengal Gram Dal, Cashew Nuts, Onion, Ginger, Curry Leaves, Ghee.",
    storage: "Keep in a thermal pot. Consume within 12 hours of preparation.",
    color: "#f15bb5",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Ghee Ven Pongal",
    category: "Main Course",
    price: 85,
    description: "Comforting South Indian dish made of rice and yellow moong lentils mashed together, seasoned with crushed black pepper, cumin seeds, ginger, curry leaves, and golden cashews roasted in hot ghee.",
    ingredients: "Raw Rice, Split Yellow Mung Lentils (Moong Dal), Cumin Seeds, Whole Black Pepper, Ginger, Cashew Nuts, Ghee.",
    storage: "Best served hot. Reheat with a splash of water if it thickens over time.",
    color: "#ff9f1c",
    image: "https://images.pexels.com/photos/20422132/pexels-photo-20422132.jpeg"
  },
  {
    id: 10,
    name: "Spicy Chicken 65",
    category: "Tiffin & Snacks",
    price: 160,
    description: "Fiery deep-fried bite-sized chicken pieces marinated with yogurt, red chilies, garlic, and curry leaves. A classic hot appetizer of South India.",
    ingredients: "Chicken Thigh Pieces, Yogurt, Ginger-Garlic Paste, Kashmiri Chili, Rice Flour, Corn Flour, Curry Leaves.",
    storage: "Serve hot and crispy with lemon wedges and onion rings. Reheat in air fryer for best crunch.",
    color: "#ffc247",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Classic Tandoori Chicken (Half)",
    category: "Tandoori & Fry",
    price: 240,
    description: "Succulent chicken-on-the-bone marinated in a heavy mixture of hung curd, lime juice, ginger-garlic paste, and traditional tandoori spices, slow-grilled in a clay oven.",
    ingredients: "Chicken Leg & Breast, Hung Yogurt, Lemon Juice, Tandoori Masala, Mustard Oil, Ginger-Garlic.",
    storage: "Refrigerate at 4°C if not consuming immediately. Reheat in oven or grill before serving.",
    color: "#e71d36",
    image: "https://images.pexels.com/photos/29173111/pexels-photo-29173111.jpeg"
  },
  {
    id: 12,
    name: "Ambur Chicken Biriyani",
    category: "Main Course",
    price: 220,
    description: "Famous Tamil Nadu style biriyani made with Seeraga Samba rice, tender chicken, mint, coriander, and curd, slow cooked in a traditional Dum style for ultimate flavour fusion.",
    ingredients: "Seeraga Samba Rice, Chicken, Ghee, Onions, Tomatoes, Mint Leaves, Coriander Leaves, Curd, Biriyani Spices.",
    storage: "Keep hot in dumpot. Store leftovers in a refrigerator and consume within 24 hours.",
    color: "#2ec4b6",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "Egg Kothu Parotta",
    category: "Tiffin & Snacks",
    price: 140,
    description: "Popular street food made by shredding flaky parottas on a hot griddle and beating them together with scrambled eggs, onions, green chilies, and spicy salna gravy.",
    ingredients: "Flaky Parotta, Eggs, Onions, Green Chilies, Chicken Salna, Fennel Seeds, Curry Leaves.",
    storage: "Serve hot off the griddle. Consume within 6 hours of preparation.",
    color: "#01baef",
    image: "https://img.freepik.com/premium-photo/chicken-kothu-parotta-curried-shredded-indian-flatbread-popular-south-indian-street-food-made-with-layered-bread-pieces-meat-egg-vegetables-selective-focus_726363-644.jpg?w=1060"
  },
  {
    id: 14,
    name: "Chettinad Kadai Chicken",
    category: "Tandoori & Fry",
    price: 210,
    description: "Semi-dry chicken curry prepared in a kadai (wok) featuring succulent chicken pieces cooked in a base of roasted bell peppers, onions, and freshly ground kadai spices.",
    ingredients: "Chicken, Coriander Seeds, Dry Red Chilies, Fennel Seeds, Bell Peppers, Onions, Tomato Paste, Ginger-Garlic.",
    storage: "Refrigerate unused portions below 4°C. Reheat thoroughly on a stovetop before eating.",
    color: "#ff7b00",
    image: "https://tse2.mm.bing.net/th/id/OIP.asu75nUlEGuN2qqX0rkIgQHaHa?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 15,
    name: "Meen Varuval (Spicy Fish Fry)",
    category: "Seafood Specialties",
    price: 230,
    description: "Steak slices of fresh catch marinated in a tangy red chili paste, turmeric, lemon juice, and curry leaves, shallow fried on a flat tawa to a crispy, tender consistency.",
    ingredients: "Fish Steaks, Red Chili Powder, Turmeric, Lemon Juice, Ginger Paste, Fennel Seeds, Rice Flour, Oil.",
    storage: "Best consumed immediately while hot and crispy. Do not refrigerate after frying.",
    color: "#9b5de5",
    image: "https://images.pexels.com/photos/36058197/pexels-photo-36058197.jpeg"
  },
  {
    id: 16,
    name: "Chettinad Meen Kuzhambu",
    category: "Curries & Gravies",
    price: 250,
    description: "Tangy and spicy traditional fish curry cooked in a tamarind-based sauce with small onions (shallots), garlic cloves, and freshly ground Chettinad spices.",
    ingredients: "Fish, Shallots, Garlic, Tamarind Extract, Sesame Oil, Fenugreek Seeds, Curry Leaves, Fish Masala Spices.",
    storage: "Traditional curry that tastes even better the next day. Keep refrigerated and reheat before serving.",
    color: "#f15bb5",
    image: "https://media.istockphoto.com/id/910311620/photo/tasty-fish-curry.jpg?b=1&s=612x612&w=0&k=20&c=aHM7bfCF0bpc4MUtXNKwrQkta_nZEiZA1cKXkLV0ink="
  },
  {
    id: 17,
    name: "Chettinad Nandu Masala (Crab)",
    category: "Seafood Specialties",
    price: 290,
    description: "Fresh mud crabs simmered in a semi-dry, robust black pepper and coconut gravy. A spicy seafood delicacy highlighting traditional Chettinad spices.",
    ingredients: "Mud Crab, Grated Coconut, Fennel Seeds, Black Pepper, Garlic, Small Onions, Curry Leaves, Sesame Oil.",
    storage: "Store in airtight glass containers. Refrigerate below 4°C. Consume within 2 days.",
    color: "#ff9f1c",
    image: "https://images.pexels.com/photos/35267288/pexels-photo-35267288.jpeg"
  },
  {
    id: 18,
    name: "Eral Thokku (Prawn Masala)",
    category: "Seafood Specialties",
    price: 270,
    description: "Juicy prawns cooked in a thick, concentrated masala of caramelized onions, juicy tomatoes, ginger-garlic paste, and roasted cumin and pepper powder.",
    ingredients: "Prawns, Onions, Tomatoes, Ginger-Garlic Paste, Chili Powder, Garam Masala, Curry Leaves.",
    storage: "Keep chilled in airtight container. Reheat thoroughly on pan before eating.",
    color: "#ffc247",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 19,
    name: "Chicken Kuzhimanthi (Mandi)",
    category: "Main Course",
    price: 260,
    description: "Popular Arabian-inspired dish featuring smoked, tender chicken laid over a bed of highly aromatic long-grain rice, prepared inside a unique underground charcoal pit.",
    ingredients: "Basmati Rice, Mandi Spices, Smoked Chicken, Charcoal flavor, Cashew Nuts, Raisins.",
    storage: "Serve hot with tomato chutney and garlic paste. Reheat dum rice in microwave or steamer.",
    color: "#e71d36",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 20,
    name: "Traditional Mutton Kuzhambu",
    category: "Curries & Gravies",
    price: 320,
    description: "Rich, aromatic country-style lamb curry prepared with tender goat meat pieces simmered in a spiced shallot, garlic, and coconut paste.",
    ingredients: "Mutton, Small Onions, Tomatoes, Ginger-Garlic, Grated Coconut, Fennel Seeds, Cinnamon, Cloves, Chili Powder.",
    storage: "Can be refrigerated for up to 3 days. Reheat with a touch of hot water on slow fire.",
    color: "#2ec4b6",
    image: "https://images.pexels.com/photos/12737808/pexels-photo-12737808.jpeg"
  },
  {
    id: 21,
    name: "Crispy Fried Chicken (4 Pcs)",
    category: "Tandoori & Fry",
    price: 190,
    description: "Juicy chicken drumsticks breaded in seasoned flour and crispy flakes, fried to an golden crunchy exterior while retaining tender juiciness inside.",
    ingredients: "Chicken Drumsticks, Buttermilk, Seasoned Flour, Garlic Powder, Paprika, Oil for deep frying.",
    storage: "Keep in a dry container. Reheat in oven/air fryer at 200°C for 3-4 minutes to restore crunchiness.",
    color: "#01baef",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 22,
    name: "Spicy Pepper Chicken Masala",
    category: "Curries & Gravies",
    price: 200,
    description: "Fiery dry chicken dish cooked in sesame oil, loaded with crushed black peppercorns, shallots, garlic, and toasted curry leaves.",
    ingredients: "Chicken, Crushed Black Pepper, Sesame Oil, Fennel Seeds, Garlic, Shallots, Curry Leaves.",
    storage: "Keep refrigerated. Tastes delicious when served hot alongside hot rasam rice or parottas.",
    color: "#ff7b00",
    image: "https://images.pexels.com/photos/35066816/pexels-photo-35066816.jpeg"
  },
  {
    id: 23,
    name: "Kadai Varuval",
    category: "Kadai Varuval",
    price: 120,
    description: "A spicy and flavorful semi-dry chicken dish cooked in a kadai, featuring succulent chicken pieces in a rich base of roasted bell peppers, onions, and freshly ground kadai spices.",
    ingredients: "Chicken, Coriander Seeds, Dry Red Chilies, Fennel Seeds, Bell Peppers, Onions, Tomato Paste, Ginger-Garlic.",
    storage: "Refrigerate unused portions below 4°C. Reheat thoroughly on a stovetop before eating.",
    color: "#ff7b00",
    image: "https://4.bp.blogspot.com/-4cczqieN_Oo/WD_NhSLNKjI/AAAAAAAAFxg/JQGtuqgDWGMd_t4LjRP3dI-bKAjPasAFQCLcB/s1600/Kaadai%2BFry%2B-%2BMiddle.JPG"
  },
  {
    id: 24,
    name: "Mutton Briyani",
    category: "Briyani",
    price: 210,
    description: "Flavourful and aromatic biryani made with tender mutton pieces slow-cooked with fragrant basmati rice and a blend of traditional Indian spices, garnished with fresh herbs and fried onions.",
    ingredients: "Mutton, Basmati Rice, Yogurt, Ginger-Garlic Paste, Green Chilies, Mint Leaves, Coriander Leaves, Onion, Tomatoes, Saffron Milk, Biryani Spices.",
    storage: "Store in airtight container. Refrigerate below 4°C. Serve hot.",
    color: "#ff7b00",
    image: "https://srinivasabhavan.com/wp-content/uploads/2024/11/Spl.Mutton-Biryani.jpg"
  },
  {
    id: 25,
    name: "Pani Puri",
    category: "Indian Snacks",
    price: 50,
    description: "Crispy hollow puris filled with spicy, tangy mint water and sweet tamarind chutney with a potato and chickpea filling.",
    ingredients: "Semolina, Wheat Flour, Potatoes, Chickpeas, Mint, Tamarind, Spices.",
    storage: "Consume immediately for best taste. Do not store filled puris.",
    color: "#2ec4b6",
    image: "https://i.pinimg.com/originals/5e/e3/bc/5ee3bcf7d3ab1002650474da1d8bbb24.jpg"
  },
  {
    id: 26,
    name: "Roadside Kalan (Mushroom Fry)",
    category: "Indian Snacks",
    price: 60,
    description: "Popular street food from Tamil Nadu, featuring deep-fried mushroom pieces tossed in a spicy, flavorful sauce.",
    ingredients: "Mushrooms, Cabbage, Corn Flour, Spices, Tomato Sauce, Soy Sauce, Coriander.",
    storage: "Serve hot. Consume within a few hours for the best crunch and flavor.",
    color: "#ff7b00",
    image: "https://i.ytimg.com/vi/jrGafUms1Zc/maxresdefault.jpg"
  },
  {
    id: 27,
    name: "Egg Paecho",
    category: "Indian Snacks",
    price: 70,
    description: "A unique Burmese-inspired street food delicacy featuring boiled eggs topped with crunchy fried onions, garlic oil, and spicy tangy dressing.",
    ingredients: "Boiled Eggs, Fried Onions, Garlic Oil, Tamarind Extract, Chili Flakes, Roasted Gram Flour.",
    storage: "Best consumed fresh. Refrigerate if needed and bring to room temperature before serving.",
    color: "#ffc247",
    image: "https://tse3.mm.bing.net/th/id/OIP.C-lXkzQUjj6dErBZX3GKkQHaEK?r=0&pid=ImgDet&w=201&h=113&c=7&o=7&rm=3"
  },
  {
    id: 28,
    name: "samosa",
    category: "Indian Snacks",
    price: 15,
    description: "crispy, triangular pastries filled with a flavorful mixture of spiced potatoes, onions, and peas.",
    ingredients: " Potatoes, Peas, Onions, Mixed Spices, Pastry Sheets, Oil.",
    storage: "Serve fresh. Can be kept in a cool place for a few hours. Toss well before eating.",
    color: "#ff9f1c",
    image: "https://1.bp.blogspot.com/-HjQUoobYjPk/XnbqnOcLH9I/AAAAAAAALaM/BcaPi0MV-mwFxsogI2eH0pMEHkIp_YD5ACLcBGAsYHQ/s1600/20170920_175303.jpg"
  },
  {
    id: 29,
    name: "paruppu vadai",
    category: "Indian Snacks",
    price: 15,
    description: "Paruppu Vadai, also known as Masala Vada, is a popular South Indian snack made from soaked and coarsely ground chana dal mixed with onions, green chilies, curry leaves, and spices. These deep-fried lentil patties are known for their crunchy exterior and spicy interior, making them a beloved choice during festivals and casual meals. ",
    ingredients: "",
    storage: "Store in airtight container below 5°C and consume within 24 hours.",
    color: "#e71d36",
    image: "https://th.bing.com/th/id/OIP.FwONXmUgR2Tt_Kr3g-F_PwHaHE?w=187&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
  }


];

// Shopping Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById("products-grid");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const cartToggle = document.getElementById("cart-toggle");
const btnCloseCart = document.getElementById("btn-close-cart");
const cartItemsList = document.getElementById("cart-items-list");
const cartCountBadge = document.getElementById("cart-count");
const cartSubtotalVal = document.getElementById("cart-subtotal-val");
const cartTaxVal = document.getElementById("cart-tax-val");
const cartTotalVal = document.getElementById("cart-total-val");
const btnCheckout = document.getElementById("btn-checkout");
const toastContainer = document.getElementById("toast-container");

// Checkout Modal Elements
const checkoutModalOverlay = document.getElementById("checkout-modal-overlay");
const btnCloseCheckout = document.getElementById("btn-close-checkout");
const checkoutForm = document.getElementById("checkout-form");
const checkoutFinalTotal = document.getElementById("checkout-final-total");

// Detailed Modal Elements
const modalOverlay = document.getElementById("modal-overlay");
const btnCloseModal = document.getElementById("btn-close-modal");
const modalContainer = document.getElementById("modal-container");

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  setupEventListeners();
});

// Setup Events
function setupEventListeners() {
  // Category Filtering
  categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterAndSortProducts();
    });
  });

  // Search Input
  searchInput.addEventListener("input", filterAndSortProducts);

  // Sorting
  sortSelect.addEventListener("change", filterAndSortProducts);

  // Cart Toggle
  cartToggle.addEventListener("click", toggleCart);
  btnCloseCart.addEventListener("click", toggleCart);
  cartOverlay.addEventListener("click", toggleCart);

  // Modal Close
  btnCloseModal.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Checkout
  btnCheckout.addEventListener("click", handleCheckout);

  if (btnCloseCheckout) {
    btnCloseCheckout.addEventListener("click", closeCheckoutModal);
    checkoutModalOverlay.addEventListener("click", (e) => {
      if (e.target === checkoutModalOverlay) closeCheckoutModal();
    });
    checkoutForm.addEventListener("submit", processOrder);
  }
}

// Generate Premium Vector SVGs dynamically for snack placeholders
function generateSVGPlaceholder(name, category, colorHex) {
  // Select pattern based on category
  let pattern = "";
  if (category === "Fresh Snacks") {
    // Samosa-like triangles
    pattern = `
      <polygon points="100,50 150,130 50,130" fill="${colorHex}" opacity="0.8"/>
      <polygon points="100,70 135,125 65,125" fill="#181826" opacity="0.9"/>
      <circle cx="100" cy="105" r="12" fill="${colorHex}" opacity="0.6"/>
      <path d="M 60,140 Q 100,160 140,140" stroke="${colorHex}" stroke-width="4" fill="none" opacity="0.5" stroke-dasharray="5,5"/>
    `;
  } else if (category === "Sweets") {
    // Round syrup dumplings/bowls
    pattern = `
      <circle cx="100" cy="90" r="45" fill="${colorHex}" opacity="0.15"/>
      <circle cx="100" cy="90" r="32" fill="${colorHex}" opacity="0.85"/>
      <circle cx="100" cy="90" r="25" fill="#fff" opacity="0.1"/>
      <circle cx="75" cy="75" r="14" fill="${colorHex}" opacity="0.6"/>
      <circle cx="125" cy="110" r="18" fill="${colorHex}" opacity="0.4"/>
      <line x1="60" y1="135" x2="140" y2="135" stroke="${colorHex}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 90,50 C 95,30 105,30 110,50" stroke="${colorHex}" stroke-width="2" fill="none" opacity="0.7"/>
    `;
  } else if (category === "Packaged Snacks") {
    // Spirals / Murukku pattern
    pattern = `
      <path d="M 100,90 A 8,8 0 0,1 100,106 A 16,16 0 0,1 100,74 A 24,24 0 0,1 100,122 A 32,32 0 0,1 100,58 A 40,40 0 0,1 100,138" 
        fill="none" stroke="${colorHex}" stroke-width="9" stroke-linecap="round" opacity="0.8"/>
      <circle cx="100" cy="98" r="8" fill="#181826"/>
    `;
  } else if (category === "Fresh Foods") {
    // Tikka skewers or paneer blocks
    pattern = `
      <rect x="50" y="75" width="40" height="40" rx="4" fill="${colorHex}" opacity="0.9" transform="rotate(15, 70, 95)"/>
      <rect x="110" y="65" width="40" height="40" rx="4" fill="${colorHex}" opacity="0.7" transform="rotate(-10, 130, 85)"/>
      <rect x="80" y="105" width="40" height="40" rx="4" fill="${colorHex}" opacity="0.5" transform="rotate(45, 100, 125)"/>
      <line x1="40" y1="95" x2="160" y2="95" stroke="#ffffff" stroke-width="2" opacity="0.3"/>
    `;
  } else if (category === "Instant Foods") {
    // Bowl with steaming vapor
    pattern = `
      <path d="M 50,95 C 50,135 150,135 150,95 Z" fill="${colorHex}" opacity="0.85"/>
      <path d="M 75,75 Q 85,60 75,45" fill="none" stroke="${colorHex}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
      <path d="M 100,75 Q 110,55 100,40" fill="none" stroke="${colorHex}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <path d="M 125,75 Q 135,60 125,45" fill="none" stroke="${colorHex}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
      <line x1="40" y1="95" x2="160" y2="95" stroke="#181826" stroke-width="4"/>
    `;
  } else {
    // Default condiment/pickle jar
    pattern = `
      <rect x="70" y="60" width="60" height="75" rx="10" fill="${colorHex}" opacity="0.85"/>
      <rect x="80" y="48" width="40" height="12" rx="4" fill="#ffffff" opacity="0.7"/>
      <circle cx="100" cy="95" r="16" fill="#181826" opacity="0.8"/>
      <path d="M 95,95 L 105,95 M 100,90 L 100,100" stroke="${colorHex}" stroke-width="3" stroke-linecap="round"/>
    `;
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" class="product-illustration">
      <defs>
        <radialGradient id="grad-${name.replace(/\s+/g, '')}" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#24243a"/>
          <stop offset="100%" stop-color="#0c0c14"/>
        </radialGradient>
      </defs>
      <rect width="200" height="180" fill="url(#grad-${name.replace(/\s+/g, '')})"/>
      
      <!-- Background subtle patterns -->
      <circle cx="100" cy="90" r="75" fill="none" stroke="${colorHex}" stroke-width="1" stroke-dasharray="4,12" opacity="0.15"/>
      <circle cx="100" cy="90" r="60" fill="none" stroke="${colorHex}" stroke-width="0.5" opacity="0.1"/>
      
      <!-- Main Category Pattern -->
      ${pattern}
      
      <!-- Spice dust effects -->
      <circle cx="35" cy="50" r="1.5" fill="${colorHex}" opacity="0.4"/>
      <circle cx="165" cy="130" r="2" fill="${colorHex}" opacity="0.3"/>
      <circle cx="50" cy="120" r="1.2" fill="#fff" opacity="0.5"/>
      <circle cx="150" cy="40" r="1.8" fill="#fff" opacity="0.4"/>
    </svg>
  `;
}

// Calculate and Display Shelf Life
function calculateShelfLife(makingStr, expiryStr) {
  if (!makingStr || !expiryStr) {
    return {
      totalDays: 1,
      remainingDays: 1,
      percentRemaining: 100,
      freshnessClass: "fresh",
      freshnessLabel: "Freshly Made"
    };
  }
  const current = new Date("2026-05-20"); // Fixed simulation base time to match local system metadata
  const making = new Date(makingStr);
  const expiry = new Date(expiryStr);

  const totalLifespan = expiry - making;
  const remainingLifespan = expiry - current;

  const totalDays = Math.ceil(totalLifespan / (1000 * 60 * 60 * 24));
  const remainingDays = Math.ceil(remainingLifespan / (1000 * 60 * 60 * 24));

  let percentRemaining = Math.round((remainingLifespan / totalLifespan) * 100);
  percentRemaining = Math.max(0, Math.min(100, percentRemaining)); // Clamp between 0-100

  let freshnessClass = "fresh";
  let freshnessLabel = "Extremely Fresh";

  if (remainingDays <= 0) {
    freshnessClass = "expired";
    freshnessLabel = "Expired";
    percentRemaining = 0;
  } else if (percentRemaining <= 25) {
    freshnessClass = "expired";
    freshnessLabel = "Use Soon (Expiring)";
  } else if (percentRemaining <= 60) {
    freshnessClass = "warning";
    freshnessLabel = "Moderate Shelf Life";
  }

  return {
    totalDays,
    remainingDays,
    percentRemaining,
    freshnessClass,
    freshnessLabel
  };
}

// Render Product Cards
function renderProducts(items) {
  productsGrid.innerHTML = "";

  if (items.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">
        <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: var(--accent-saffron); opacity: 0.5;"></i>
        <h3 style="font-family: var(--font-heading); margin-bottom: 0.5rem;">No Products Found</h3>
        <p>Try refining your search terms or selecting a different category.</p>
      </div>
    `;
    return;
  }

  items.forEach((item, index) => {
    const shelfLife = calculateShelfLife(item.makingDate, item.expiryDate);
    const card = document.createElement("div");
    card.className = "product-card animate-fade-in";
    card.style.animationDelay = `${index * 0.05}s`;

    // Format dates nicely
    const formatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    const makingFormatted = item.makingDate ? new Date(item.makingDate).toLocaleDateString('en-US', formatOptions) : 'Freshly Prepared';
    const expiryFormatted = item.expiryDate ? new Date(item.expiryDate).toLocaleDateString('en-US', formatOptions) : 'Best before 24h';

    card.innerHTML = `
      <span class="product-badge">${item.category}</span>
      <div class="product-img-wrapper">
        <img src="${item.image}" alt="${item.name}" class="product-image">
      </div>
      <div class="product-info">
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.description}</p>
        
        <div class="card-dates">
          <div class="card-date-row">
            <span class="date-label">Mfg Date:</span>
            <span class="date-val">${makingFormatted}</span>
          </div>
          <div class="card-date-row">
            <span class="date-label">Exp Date:</span>
            <span class="date-val">${expiryFormatted}</span>
          </div>
          <div class="card-date-row" style="margin-top: 0.5rem; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 0.4rem;">
            <span class="date-label">Status:</span>
            <span class="freshness-indicator">
              <span class="dot ${shelfLife.freshnessClass}"></span>
              <span style="color: ${shelfLife.freshnessClass === 'fresh' ? 'var(--accent-teal)' : shelfLife.freshnessClass === 'warning' ? 'var(--accent-saffron)' : 'var(--accent-chili)'}">${shelfLife.freshnessLabel}</span>
            </span>
          </div>
        </div>
        
        <div class="card-footer">
          <span class="price-tag">₹${item.price}</span>
          <div class="card-actions">
            <button class="btn-icon-only btn-view-details" data-id="${item.id}" title="View Details">
              <i class="fas fa-info-circle"></i>
            </button>
            <button class="btn-add-cart" data-id="${item.id}">
              <i class="fas fa-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    `;

    // Event listeners for individual card actions
    card.querySelector(".btn-view-details").addEventListener("click", () => showProductDetails(item.id));
    card.querySelector(".btn-add-cart").addEventListener("click", () => addToCart(item.id));

    productsGrid.appendChild(card);
  });
}

// Filter and Sort Products
function filterAndSortProducts() {
  const activeCategory = document.querySelector(".category-btn.active").textContent.trim();
  const searchVal = searchInput.value.toLowerCase().trim();
  const sortVal = sortSelect.value;

  let filtered = [...products];

  // 1. Filter by category
  if (activeCategory !== "All Dishes") {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  // 2. Filter by search query
  if (searchVal) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchVal) ||
      p.description.toLowerCase().includes(searchVal) ||
      p.ingredients.toLowerCase().includes(searchVal)
    );
  }

  // 3. Sort
  if (sortVal === "price-low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortVal === "price-high-low") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortVal === "expiry-soon") {
    filtered.sort((a, b) => {
      const infoA = calculateShelfLife(a.makingDate, a.expiryDate);
      const infoB = calculateShelfLife(b.makingDate, b.expiryDate);
      return infoA.remainingDays - infoB.remainingDays;
    });
  } else if (sortVal === "mfg-recent") {
    filtered.sort((a, b) => new Date(b.makingDate) - new Date(a.makingDate));
  }

  renderProducts(filtered);
}

// Open / Close Cart Sidebar
function toggleCart() {
  cartSidebar.classList.toggle("open");
  cartOverlay.classList.toggle("open");
}

// Add Item to Cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCartUI();
  showToast("Added to Basket", `${product.name} has been added to your supermarket bag.`);
}

// Remove / Decrement from Cart
function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  updateCartUI();
}

function removeFromCart(productId) {
  const item = cart.find(item => item.id === productId);
  cart = cart.filter(i => i.id !== productId);
  updateCartUI();
  if (item) {
    showToast("Removed from Basket", `${item.name} removed.`);
  }
}

// Update Cart DOM
function updateCartUI() {
  // Update badge count
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountBadge.textContent = totalCount;

  // Render list
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="cart-empty-state">
        <i class="fas fa-shopping-basket"></i>
        <p>Your basket is currently empty.</p>
        <button class="btn-checkout" style="margin-top: 1.5rem; background: transparent; border: 1px solid var(--border-color); color: var(--text-muted);" onclick="toggleCart()">Shop Now</button>
      </div>
    `;

    cartSubtotalVal.textContent = "₹0";
    cartTaxVal.textContent = "₹0";
    cartTotalVal.textContent = "₹0";
    btnCheckout.disabled = true;
    btnCheckout.style.opacity = 0.5;
    btnCheckout.style.cursor = "not-allowed";
    return;
  }

  btnCheckout.disabled = false;
  btnCheckout.style.opacity = 1;
  btnCheckout.style.cursor = "pointer";

  let subtotal = 0;

  cart.forEach(item => {
    const itemSubtotal = item.price * item.quantity;
    subtotal += itemSubtotal;

    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
      <div class="cart-item-thumb">
        <div style="width: 44px; height: 44px; overflow: hidden; display: flex; align-items: center; justify-content: center; border-radius: 4px;">
          <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        </div>
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <span class="cart-item-price">₹${item.price}</span>
        <div class="cart-item-quantity-controls">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="btn-remove-item" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash-alt"></i>
      </button>
    `;

    cartItemsList.appendChild(row);
  });

  // Calculate taxes (Gourmet items 5% SGST + 5% CGST = 10%)
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  cartSubtotalVal.textContent = `₹${subtotal}`;
  cartTaxVal.textContent = `₹${tax}`;
  cartTotalVal.textContent = `₹${total}`;
}

// Show Product Details Modal ("pop i want")
function showProductDetails(productId) {
  const item = products.find(p => p.id === productId);
  if (!item) return;

  const shelfLife = calculateShelfLife(item.makingDate, item.expiryDate);
  const formatOptions = { month: 'long', day: 'numeric', year: 'numeric' };
  const makingFormatted = item.makingDate ? new Date(item.makingDate).toLocaleDateString('en-US', formatOptions) : 'Freshly Prepared';
  const expiryFormatted = item.expiryDate ? new Date(item.expiryDate).toLocaleDateString('en-US', formatOptions) : 'Best before 24h';

  // Fill Modal Data
  const modalMedia = document.getElementById("modal-media");
  modalMedia.innerHTML = `
    <span class="modal-badge">${item.category}</span>
    <img src="${item.image}" alt="${item.name}" class="modal-image">
  `;

  document.getElementById("modal-title").textContent = item.name;
  document.getElementById("modal-desc").textContent = item.description;
  document.getElementById("modal-ingredients").textContent = item.ingredients;
  document.getElementById("modal-storage").textContent = item.storage;
  document.getElementById("modal-mfg").textContent = makingFormatted;
  document.getElementById("modal-exp").textContent = expiryFormatted;
  document.getElementById("modal-price-val").textContent = `₹${item.price}`;

  // Expiry Progress Bar setup
  const shelfLifeBar = document.getElementById("shelf-life-bar");
  const shelfLifeDays = document.getElementById("shelf-life-days");
  const shelfLifeStatus = document.getElementById("shelf-life-status");

  shelfLifeBar.style.width = "0%";

  setTimeout(() => {
    shelfLifeBar.style.width = `${shelfLife.percentRemaining}%`;

    // Dynamic color depending on shelf-life left
    if (shelfLife.freshnessClass === "expired") {
      shelfLifeBar.style.background = "var(--accent-chili)";
    } else if (shelfLife.freshnessClass === "warning") {
      shelfLifeBar.style.background = "var(--accent-saffron)";
    } else {
      shelfLifeBar.style.background = "linear-gradient(to right, var(--accent-teal), var(--accent-saffron))";
    }
  }, 100);

  if (shelfLife.remainingDays <= 0) {
    shelfLifeDays.innerHTML = `<span style="color: var(--accent-chili)">EXPIRED</span>`;
    shelfLifeStatus.textContent = "This product has passed its recommended expiry and cannot be purchased.";
  } else {
    shelfLifeDays.innerHTML = `<span>${shelfLife.remainingDays} Days Left</span>`;
    shelfLifeStatus.textContent = `${shelfLife.percentRemaining}% of guaranteed shelf-life remaining (${shelfLife.totalDays} days total shelf life).`;
  }

  // Hook add-to-cart in modal
  const modalActionBtn = document.getElementById("modal-action-btn");
  modalActionBtn.onclick = () => {
    addToCart(item.id);
    closeModal();
  };

  if (shelfLife.remainingDays <= 0) {
    modalActionBtn.disabled = true;
    modalActionBtn.style.opacity = 0.5;
    modalActionBtn.style.cursor = "not-allowed";
    modalActionBtn.innerHTML = `<i class="fas fa-ban"></i> Expired Product`;
  } else {
    modalActionBtn.disabled = false;
    modalActionBtn.style.opacity = 1;
    modalActionBtn.style.cursor = "pointer";
    modalActionBtn.innerHTML = `<i class="fas fa-shopping-basket"></i> Add to Basket`;
  }

  // Open modal animation
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = ""; // Enable scrolling
}

// Toast Notifications System
function showToast(title, message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <i class="fas fa-check-circle toast-icon"></i>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;

  toastContainer.appendChild(toast);

  // Trigger animation frame
  setTimeout(() => {
    toast.classList.add("show");
  }, 50);

  // Auto remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3500);
}

// Checkout simulation
function handleCheckout() {
  if (cart.length === 0) return;

  // Open checkout modal instead of immediate checkout
  toggleCart();
  if (checkoutFinalTotal) checkoutFinalTotal.textContent = cartTotalVal.textContent;
  if (checkoutModalOverlay) {
    checkoutModalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeCheckoutModal() {
  if (checkoutModalOverlay) {
    checkoutModalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }
}

function processOrder(e) {
  e.preventDefault();

  const finalTotal = cartTotalVal.textContent;
  cart = [];
  updateCartUI();
  closeCheckoutModal();
  if (checkoutForm) checkoutForm.reset();

  showToast("Order Successful!", `Your order has been placed successfully. Total: ${finalTotal}. Thank you for dining with Kathir Hotel!`);
}
