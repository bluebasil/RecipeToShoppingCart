// ============================================================
//  Recipe Shopping Cart App — Base Data
//  Sourced from "Recipe to Shopping Cart App.xlsx"
//  User additions are layered on top via localStorage.
// ============================================================

const STORAGE_KEY = 'recipeShoppingCartData';

const BASE_DATA = {
  recipes: [
    { id: 1,  name: "Karnıyarık",                          servings: 6, link: "https://yemek.com/tarif/karniyarik/",                                notes: "No butter used. Before putting it in the oven make a fried tomato paste and boiled water sauce and add it to the casserole." },
    { id: 2,  name: "Basa Curry",                          servings: 4, link: "",                                                                     notes: "" },
    { id: 3,  name: "The Quickest Beef Kofta",             servings: 4, link: "",                                                                     notes: "" },
    { id: 4,  name: "Marinated Chicken",                   servings: 2, link: "https://www.nefisyemektarifleri.com/marine-soslu-tavuk-10505253/",     notes: "" },
    { id: 5,  name: "Chicken Schnitzel and Apple Slaw",    servings: 4, link: "",                                                                     notes: "" },
    { id: 6,  name: "Cauliflower Mac and Cheese with Chicken", servings: 4, link: "",                                                                 notes: "" },
    { id: 7,  name: "Chimichurri Nourish Bowl",            servings: 4, link: "",                                                                     notes: "" },
    { id: 8,  name: "Caribbean-Style Beef Bowls",          servings: 4, link: "",                                                                     notes: "" },
    { id: 9,  name: "Pesto Beef Burgers",                  servings: 4, link: "",                                                                     notes: "" },
    { id: 10, name: "Quick Smashburger Tacos",             servings: 4, link: "",                                                                     notes: "" },
    { id: 11, name: "Stuffed Peppers (Dolma)",             servings: 7, link: "https://yemek.com/tarif/kiymali-biber-dolmasi/",                       notes: "" },
    { id: 12, name: "Chicken Rice (Tavuklu Pilav)",        servings: 6, link: "https://drive.google.com/drive/folders/0AMMbs-NSxEmBUk9PVA",           notes: "" },
  ],

  ingredients: [
    { id: 1,  name: "Eggplant",               preferredUOM: "Quantity" },
    { id: 2,  name: "Canola Oil",             preferredUOM: "Cup" },
    { id: 3,  name: "Onion",                  preferredUOM: "Quantity Large" },
    { id: 4,  name: "Green California Pepper",preferredUOM: "Quantity Large" },
    { id: 5,  name: "Lean Beef",              preferredUOM: "gram" },
    { id: 6,  name: "Garlic",                 preferredUOM: "cloves" },
    { id: 7,  name: "Tomato Paste",           preferredUOM: "tbsp" },
    { id: 8,  name: "Pepper Paste",           preferredUOM: "tbsp" },
    { id: 9,  name: "Salt",                   preferredUOM: "tsp" },
    { id: 10, name: "Black Pepper Ground",    preferredUOM: "tsp" },
    { id: 11, name: "Tomato",                 preferredUOM: "Quantity" },
    { id: 12, name: "Long Pepper",            preferredUOM: "Quantity" },
    { id: 13, name: "Basa Fillet",            preferredUOM: "Quantity" },
    { id: 14, name: "Rice",                   preferredUOM: "Cup" },
    { id: 15, name: "Curry Paste",            preferredUOM: "tbsp" },
    { id: 16, name: "Curry Powder",           preferredUOM: "tbsp" },
    { id: 17, name: "Zucchini",               preferredUOM: "Quantity" },
    { id: 18, name: "Coconut Milk",           preferredUOM: "mL" },
    { id: 19, name: "Soy Sauce",              preferredUOM: "tsp" },
    { id: 20, name: "Carrot",                 preferredUOM: "Quantity" },
    { id: 21, name: "Middle Eastern Seasoning", preferredUOM: "tbsp" },
    { id: 22, name: "Couscous",               preferredUOM: "Cup" },
    { id: 23, name: "Parsley",                preferredUOM: "gram" },
    { id: 24, name: "Mint",                   preferredUOM: "gram" },
    { id: 25, name: "Yogurt",                 preferredUOM: "Cup" },
    { id: 26, name: "Feta Cheese",            preferredUOM: "Cup" },
    { id: 27, name: "Chicken Legs",           preferredUOM: "gram" },
    { id: 28, name: "Thyme",                  preferredUOM: "tsp" },
    { id: 29, name: "Olive Oil",              preferredUOM: "tbsp" },
    { id: 30, name: "Chicken Thighs",         preferredUOM: "gram" },
    { id: 31, name: "Mayonnaise",             preferredUOM: "tbsp" },
    { id: 32, name: "Breadcrumbs",            preferredUOM: "Cup" },
    { id: 33, name: "Potato",                 preferredUOM: "Quantity" },
    { id: 34, name: "Dill",                   preferredUOM: "gram" },
    { id: 35, name: "Cabbage Mix",            preferredUOM: "gram" },
    { id: 36, name: "Apple",                  preferredUOM: "Quantity" },
    { id: 37, name: "Mustard",                preferredUOM: "tbsp" },
    { id: 38, name: "Vinegar",                preferredUOM: "tbsp" },
    { id: 39, name: "Rigatoni (pasta)",       preferredUOM: "gram" },
    { id: 40, name: "Cauliflower",            preferredUOM: "gram" },
    { id: 41, name: "Cheddar Cheese",         preferredUOM: "gram" },
    { id: 42, name: "Cream",                  preferredUOM: "mL" },
    { id: 43, name: "Baby Spinach",           preferredUOM: "gram" },
    { id: 44, name: "Turmeric",               preferredUOM: "tbsp" },
    { id: 45, name: "Chicken Stock Powder",   preferredUOM: "tbsp" },
    { id: 46, name: "Red Pepper",             preferredUOM: "Quantity" },
    { id: 47, name: "Green Peas",             preferredUOM: "gram" },
    { id: 48, name: "Burger Bun",             preferredUOM: "Quantity" },
    { id: 49, name: "Basil Pesto",            preferredUOM: "gram" },
    { id: 50, name: "Italian Spice Blend",    preferredUOM: "tsp" },
    { id: 51, name: "Tortillas",              preferredUOM: "Quantity" },
    { id: 52, name: "Cucumber",               preferredUOM: "Quantity Small" },
    { id: 53, name: "Ranch Dressing",         preferredUOM: "tbsp" },
    { id: 54, name: "Peppers",                preferredUOM: "Quantity" },
    { id: 55, name: "Butter",                 preferredUOM: "tbsp" },
  ],

  factlist: [
    // Recipe 1 — Karnıyarık (6 servings)
    { factId: 1,  ingredientId: 1,  measurement: 6,     uom: "Quantity",       recipeId: 1 },
    { factId: 2,  ingredientId: 2,  measurement: 3,     uom: "tbsp",           recipeId: 1 },
    { factId: 3,  ingredientId: 3,  measurement: 1,     uom: "Quantity Large", recipeId: 1 },
    { factId: 4,  ingredientId: 4,  measurement: 1,     uom: "Quantity Large", recipeId: 1 },
    { factId: 5,  ingredientId: 5,  measurement: 350,   uom: "gram",           recipeId: 1 },
    { factId: 6,  ingredientId: 6,  measurement: 2,     uom: "cloves",         recipeId: 1 },
    { factId: 7,  ingredientId: 7,  measurement: 0.5,   uom: "tbsp",           recipeId: 1 },
    { factId: 8,  ingredientId: 8,  measurement: 0.5,   uom: "tbsp",           recipeId: 1 },
    { factId: 9,  ingredientId: 9,  measurement: 1,     uom: "tsp",            recipeId: 1 },
    { factId: 10, ingredientId: 10, measurement: 1,     uom: "tsp",            recipeId: 1 },
    { factId: 11, ingredientId: 11, measurement: 2,     uom: "Quantity",       recipeId: 1 },
    { factId: 12, ingredientId: 12, measurement: 6,     uom: "Quantity",       recipeId: 1 },
    { factId: 13, ingredientId: 2,  measurement: 1,     uom: "Cup",            recipeId: 1 },
    // Recipe 2 — Basa Curry (4 servings)
    { factId: 14, ingredientId: 13, measurement: 4,     uom: "Quantity",       recipeId: 2 },
    { factId: 15, ingredientId: 14, measurement: 1.5,   uom: "Cup",            recipeId: 2 },
    { factId: 16, ingredientId: 15, measurement: 4,     uom: "tbsp",           recipeId: 2 },
    { factId: 17, ingredientId: 16, measurement: 2,     uom: "tbsp",           recipeId: 2 },
    { factId: 18, ingredientId: 17, measurement: 2,     uom: "Quantity",       recipeId: 2 },
    { factId: 19, ingredientId: 18, measurement: 330,   uom: "mL",             recipeId: 2 },
    { factId: 20, ingredientId: 19, measurement: 3,     uom: "tsp",            recipeId: 2 },
    { factId: 21, ingredientId: 20, measurement: 2,     uom: "Quantity",       recipeId: 2 },
    // Recipe 3 — The Quickest Beef Kofta (4 servings)
    { factId: 22, ingredientId: 5,  measurement: 454,   uom: "gram",           recipeId: 3 },
    { factId: 23, ingredientId: 21, measurement: 2,     uom: "tbsp",           recipeId: 3 },
    { factId: 24, ingredientId: 22, measurement: 1,     uom: "Cup",            recipeId: 3 },
    { factId: 25, ingredientId: 23, measurement: 14,    uom: "gram",           recipeId: 3 },
    { factId: 26, ingredientId: 24, measurement: 14,    uom: "gram",           recipeId: 3 },
    { factId: 27, ingredientId: 25, measurement: 6,     uom: "tbsp",           recipeId: 3 },
    { factId: 28, ingredientId: 26, measurement: 0.5,   uom: "Cup",            recipeId: 3 },
    { factId: 29, ingredientId: 17, measurement: 2,     uom: "Quantity",       recipeId: 3 },
    { factId: 30, ingredientId: 11, measurement: 2,     uom: "Quantity",       recipeId: 3 },
    { factId: 31, ingredientId: 6,  measurement: 4,     uom: "cloves",         recipeId: 3 },
    // Recipe 4 — Marinated Chicken (2 servings)
    { factId: 32, ingredientId: 27, measurement: 500,   uom: "gram",           recipeId: 4 },
    { factId: 33, ingredientId: 7,  measurement: 1,     uom: "tbsp",           recipeId: 4 },
    { factId: 34, ingredientId: 29, measurement: 0.5,   uom: "Cup",            recipeId: 4 },
    { factId: 35, ingredientId: 9,  measurement: 1,     uom: "tsp",            recipeId: 4 },
    { factId: 36, ingredientId: 28, measurement: 1,     uom: "tsp",            recipeId: 4 },
    { factId: 37, ingredientId: 10, measurement: 1,     uom: "tsp",            recipeId: 4 },
    { factId: 38, ingredientId: 6,  measurement: 3,     uom: "cloves",         recipeId: 4 },
    // Recipe 5 — Chicken Schnitzel and Apple Slaw (4 servings)
    { factId: 39, ingredientId: 30, measurement: 570,   uom: "gram",           recipeId: 5 },
    { factId: 40, ingredientId: 31, measurement: 8,     uom: "tbsp",           recipeId: 5 },
    { factId: 41, ingredientId: 32, measurement: 0.666, uom: "Cup",            recipeId: 5 },
    { factId: 42, ingredientId: 33, measurement: 4,     uom: "Quantity",       recipeId: 5 },
    { factId: 43, ingredientId: 34, measurement: 7,     uom: "gram",           recipeId: 5 },
    { factId: 44, ingredientId: 35, measurement: 340,   uom: "gram",           recipeId: 5 },
    { factId: 45, ingredientId: 36, measurement: 2,     uom: "Quantity",       recipeId: 5 },
    { factId: 46, ingredientId: 37, measurement: 2,     uom: "tbsp",           recipeId: 5 },
    // Recipe 8 — Caribbean-Style Beef Bowls (4 servings)
    { factId: 47, ingredientId: 5,  measurement: 454,   uom: "gram",           recipeId: 8 },
    { factId: 48, ingredientId: 14, measurement: 1.5,   uom: "Cup",            recipeId: 8 },
    { factId: 49, ingredientId: 44, measurement: 2,     uom: "tbsp",           recipeId: 8 },
    { factId: 50, ingredientId: 45, measurement: 1,     uom: "tbsp",           recipeId: 8 },
    { factId: 51, ingredientId: 46, measurement: 2,     uom: "Quantity",       recipeId: 8 },
    { factId: 52, ingredientId: 6,  measurement: 4,     uom: "cloves",         recipeId: 8 },
    { factId: 53, ingredientId: 47, measurement: 227,   uom: "gram",           recipeId: 8 },
    { factId: 54, ingredientId: 31, measurement: 4,     uom: "tbsp",           recipeId: 8 },
    // Recipe 9 — Pesto Beef Burgers (4 servings)
    { factId: 55, ingredientId: 5,  measurement: 454,   uom: "gram",           recipeId: 9 },
    { factId: 56, ingredientId: 48, measurement: 4,     uom: "Quantity",       recipeId: 9 },
    { factId: 57, ingredientId: 31, measurement: 0.5,   uom: "Cup",            recipeId: 9 },
    { factId: 58, ingredientId: 33, measurement: 2,     uom: "Quantity",       recipeId: 9 },
    { factId: 59, ingredientId: 11, measurement: 2,     uom: "Quantity",       recipeId: 9 },
    { factId: 60, ingredientId: 49, measurement: 56,    uom: "gram",           recipeId: 9 },
    { factId: 61, ingredientId: 41, measurement: 100,   uom: "gram",           recipeId: 9 },
    { factId: 62, ingredientId: 50, measurement: 2,     uom: "tsp",            recipeId: 9 },
    { factId: 63, ingredientId: 32, measurement: 4,     uom: "tbsp",           recipeId: 9 },
    // Recipe 10 — Quick Smashburger Tacos (4 servings)
    { factId: 64, ingredientId: 5,  measurement: 500,   uom: "gram",           recipeId: 10 },
    { factId: 65, ingredientId: 51, measurement: 12,    uom: "Quantity",       recipeId: 10 },
    { factId: 66, ingredientId: 31, measurement: 4,     uom: "tbsp",           recipeId: 10 },
    { factId: 67, ingredientId: 3,  measurement: 2,     uom: "Quantity",       recipeId: 10 },
    { factId: 68, ingredientId: 41, measurement: 50,    uom: "gram",           recipeId: 10 },
    { factId: 69, ingredientId: 43, measurement: 113,   uom: "gram",           recipeId: 10 },
    { factId: 70, ingredientId: 11, measurement: 2,     uom: "Quantity",       recipeId: 10 },
    { factId: 71, ingredientId: 52, measurement: 2,     uom: "Quantity Small", recipeId: 10 },
    { factId: 72, ingredientId: 53, measurement: 4,     uom: "tbsp",           recipeId: 10 },
    // Recipe 11 — Stuffed Peppers (Dolma) (7 servings)
    { factId: 73, ingredientId: 54, measurement: 6,     uom: "Quantity",       recipeId: 11 },
    { factId: 74, ingredientId: 5,  measurement: 150,   uom: "gram",           recipeId: 11 },
    { factId: 75, ingredientId: 3,  measurement: 1,     uom: "Quantity Large", recipeId: 11 },
    { factId: 76, ingredientId: 11, measurement: 3,     uom: "Quantity",       recipeId: 11 },
    { factId: 77, ingredientId: 7,  measurement: 2,     uom: "tbsp",           recipeId: 11 },
    { factId: 78, ingredientId: 23, measurement: 50,    uom: "gram",           recipeId: 11 },
    { factId: 79, ingredientId: 14, measurement: 0.25,  uom: "Cup",            recipeId: 11 },
    { factId: 80, ingredientId: 9,  measurement: 0.5,   uom: "tsp",            recipeId: 11 },
    { factId: 81, ingredientId: 55, measurement: 2,     uom: "tbsp",           recipeId: 11 },
    { factId: 82, ingredientId: 10, measurement: 0.5,   uom: "tsp",            recipeId: 11 },
    { factId: 83, ingredientId: 25, measurement: 2,     uom: "Cup",            recipeId: 11 },
    // Recipe 12 — Chicken Rice / Tavuklu Pilav (6 servings)
    { factId: 84, ingredientId: 27, measurement: 450,   uom: "gram",           recipeId: 12 },
    { factId: 85, ingredientId: 20, measurement: 1,     uom: "Quantity",       recipeId: 12 },
    { factId: 86, ingredientId: 3,  measurement: 2,     uom: "Quantity",       recipeId: 12 },
    { factId: 87, ingredientId: 6,  measurement: 3,     uom: "cloves",         recipeId: 12 },
    { factId: 88, ingredientId: 23, measurement: 50,    uom: "gram",           recipeId: 12 },
    { factId: 89, ingredientId: 9,  measurement: 2,     uom: "tsp",            recipeId: 12 },
    { factId: 90, ingredientId: 14, measurement: 2,     uom: "Cup",            recipeId: 12 },
  ],

  conversions: [
    { from: "tbsp",           to: "Cup",            rate: 0.0625 },
    { from: "Quantity",       to: "Quantity",       rate: 1 },
    { from: "Quantity Large", to: "Quantity Large", rate: 1 },
    { from: "gram",           to: "gram",           rate: 1 },
    { from: "cloves",         to: "cloves",         rate: 1 },
    { from: "tbsp",           to: "tbsp",           rate: 1 },
    { from: "tsp",            to: "tsp",            rate: 1 },
    { from: "Cup",            to: "Cup",            rate: 1 },
    { from: "mL",             to: "mL",             rate: 1 },
    { from: "tsp",            to: "tbsp",           rate: 0.25 },
    { from: "tbsp",           to: "tsp",            rate: 4 },
    { from: "Cup",            to: "tbsp",           rate: 16 },
    { from: "Quantity Small", to: "Quantity Small", rate: 1 },
    { from: "Quantity Large", to: "Quantity",       rate: 2 },
    { from: "Quantity",       to: "Quantity Large", rate: 0.5 },
  ],
};

// ── Persistence helpers ──────────────────────────────────────

function loadAppData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) { /* ignore */ }
  return null;
}

function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) { console.error('Save failed', e); }
}

function getNextId(arr) {
  return arr.length > 0 ? Math.max(...arr.map(x => x.id || x.factId || 0)) + 1 : 1;
}
