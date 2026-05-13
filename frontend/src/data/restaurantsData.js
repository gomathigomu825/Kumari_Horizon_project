// ─── Restaurant Database ──────────────────────────────────────────────────────
// Covers every meal activity the backend trip planner can generate.
// Activity names follow the pattern: "Breakfast/Lunch/Dinner at [Restaurant]"

export const restaurantsData = [
  {
    id: 1,
    name: "Hotel Sea View",
    cuisine: "South Indian, Seafood",
    description:
      "Iconic beachfront restaurant offering stunning ocean views and authentic Chettinad cuisine. Famous for fresh seafood and traditional Tamil Nadu dishes served on banana leaves.",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    ],
    location: {
      lat: 8.0883,
      lng: 77.5413,
      address: "Beach Road, Kanyakumari",
      distanceFromBeach: "50 m",
    },
    priceRange: "₹300–800 per person",
    openingHours: "7:00 AM – 10:30 PM",
    popularDishes: ["Fish Curry Meals", "Prawn Fry", "Kerala Parotta", "Seafood Platter"],
    rating: 4.5,
    totalReviews: 2840,
    contact: "+91 4652 247241",
    bestFor: "Breakfast, Lunch, Dinner with Sea View",
  },
  {
    id: 2,
    name: "Sunset Restaurant",
    cuisine: "Multi-cuisine, Seafood",
    description:
      "Perfect sunset dining spot with open-air seating. Specialises in continental and seafood dishes with panoramic Arabian Sea views. Ideal for a leisurely lunch or romantic dinner.",
    imageUrl:
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    ],
    location: {
      lat: 8.0896,
      lng: 77.5408,
      address: "Sunset Point Road, Kanyakumari",
      distanceFromBeach: "200 m",
    },
    priceRange: "₹350–1000 per person",
    openingHours: "11:00 AM – 10:00 PM",
    popularDishes: ["Grilled Fish", "Chicken Biryani", "Masala Dosa", "Tandoori Platter"],
    rating: 4.3,
    totalReviews: 1950,
    contact: "+91 4652 246500",
    bestFor: "Sunset Dinner, Family Dining",
  },
  {
    id: 3,
    name: "Palace Cafe",
    cuisine: "Kerala, South Indian",
    description:
      "Traditional Kerala cuisine served in a heritage-style setting steps away from Padmanabhapuram Palace. Famous for authentic sadya on banana leaves and Malabar biryani.",
    imageUrl:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    ],
    location: {
      lat: 8.2562,
      lng: 77.3168,
      address: "Near Padmanabhapuram Palace, Thuckalay",
    },
    priceRange: "₹200–500 per person",
    openingHours: "8:00 AM – 8:00 PM",
    popularDishes: ["Kerala Sadya", "Appam with Stew", "Malabar Biryani", "Karimeen Pollichathu"],
    rating: 4.6,
    totalReviews: 1250,
    contact: "+91 4651 234567",
    bestFor: "Lunch after Palace visit",
  },
  {
    id: 4,
    name: "Temple Canteen",
    cuisine: "Vegetarian, Tamil Nadu",
    description:
      "Pure vegetarian canteen inside the Suchindram Temple complex. Simple, hygienic and affordable meals served the traditional way — the perfect pause after exploring the musical pillars.",
    imageUrl:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    ],
    location: {
      lat: 8.156,
      lng: 77.466,
      address: "Suchindram Temple Complex, Suchindram",
    },
    priceRange: "₹100–200 per person",
    openingHours: "7:00 AM – 2:00 PM, 4:00 PM – 7:30 PM",
    popularDishes: ["Sambar Rice", "Curd Rice", "Pongal", "Filter Coffee"],
    rating: 4.4,
    totalReviews: 890,
    bestFor: "Budget Temple Lunch",
  },
  {
    id: 5,
    name: "Beach Resort Restaurant",
    cuisine: "Multi-cuisine, Continental",
    description:
      "Luxury beachfront dining with international cuisine. The expansive terrace overlooks the ocean and hosts live music on weekend evenings — ideal for a special dinner.",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    ],
    location: {
      lat: 8.0905,
      lng: 77.5395,
      address: "Beach Resort Road, Kanyakumari",
    },
    priceRange: "₹500–1500 per person",
    openingHours: "7:00 AM – 11:00 PM",
    popularDishes: ["Continental Breakfast", "Grilled Lobster", "Pasta", "Wood-fired Pizza"],
    rating: 4.4,
    totalReviews: 720,
    bestFor: "Romantic Dinner, Luxury Dining",
  },
  {
    id: 6,
    name: "Temple Canteen (Bhagavathy)",
    cuisine: "Vegetarian, Tamil",
    description:
      "Simple vegetarian meals served near Bhagavathy Amman Temple. Famous for piping hot morning breakfasts and evening snacks prepared fresh daily.",
    imageUrl:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    ],
    location: {
      lat: 8.087,
      lng: 77.5395,
      address: "Near Bhagavathy Amman Temple, Kanyakumari",
    },
    priceRange: "₹80–150 per person",
    openingHours: "6:00 AM – 8:00 PM",
    popularDishes: ["Idli Sambar", "Medu Vada", "Pongal", "Sweet Pongal"],
    rating: 4.2,
    totalReviews: 560,
    bestFor: "Budget Breakfast",
  },
  {
    id: 7,
    name: "Seafood Shack",
    cuisine: "Seafood, Coastal",
    description:
      "Casual beach shack serving the freshest catch of the day. Open-air bamboo seating with a constant ocean breeze — the no-fuss way to enjoy Kanyakumari's famous seafood.",
    imageUrl:
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    ],
    location: {
      lat: 8.0875,
      lng: 77.5398,
      address: "Beach Road, Kanyakumari",
    },
    priceRange: "₹300–800 per person",
    openingHours: "11:00 AM – 9:00 PM",
    popularDishes: ["Fish Fry", "Prawn Masala", "Crab Curry", "Lemon Rice"],
    rating: 4.3,
    totalReviews: 980,
    bestFor: "Casual Seafood Dinner",
  },
  {
    id: 8,
    name: "Hotel Tamil Nadu",
    cuisine: "South Indian, Tamil",
    description:
      "Government-run budget hotel with consistent, authentic Tamil Nadu cuisine. Clean environment, value-for-money meals and reliable quality make this a local favourite.",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    ],
    location: {
      lat: 8.089,
      lng: 77.542,
      address: "Main Road, Kanyakumari",
    },
    priceRange: "₹150–350 per person",
    openingHours: "7:00 AM – 9:30 PM",
    popularDishes: ["Meals (Thali)", "Parotta", "Chicken Curry", "Fish Curry"],
    rating: 4.1,
    totalReviews: 2100,
    bestFor: "Budget Family Dining",
  },
  {
    id: 9,
    name: "Beach Shack",
    cuisine: "Seafood, Snacks",
    description:
      "Relaxed open-air shack on the sands of Chothavilai beach. Perfect for a casual dinner after watching the waves — everything from fried fish to cold drinks.",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    ],
    location: {
      lat: 8.115,
      lng: 77.485,
      address: "Chothavilai Beach, Kanyakumari District",
    },
    priceRange: "₹200–600 per person",
    openingHours: "12:00 PM – 9:30 PM",
    popularDishes: ["Fish Fry", "Fried Rice", "Noodles", "Fresh Lime Soda"],
    rating: 4.2,
    totalReviews: 640,
    bestFor: "Casual Beach Dinner",
  },
  {
    id: 10,
    name: "Harbor View",
    cuisine: "Seafood, South Indian",
    description:
      "Charming restaurant overlooking Kanyakumari Fishing Harbor. Fishermen bring the catch directly here, guaranteeing the freshest seafood in town.",
    imageUrl:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    ],
    location: {
      lat: 8.0893,
      lng: 77.5428,
      address: "Fishing Harbor Road, Kanyakumari",
    },
    priceRange: "₹350–900 per person",
    openingHours: "6:30 PM – 10:30 PM",
    popularDishes: ["Butter Garlic Prawns", "Stuffed Crab", "Fish Head Curry", "Coconut Rice"],
    rating: 4.5,
    totalReviews: 1340,
    bestFor: "Seafood Dinner with Harbor Views",
  },
  {
    id: 11,
    name: "Bakery & Cafe",
    cuisine: "Bakery, Snacks, Beverages",
    description:
      "Cosy air-conditioned cafe near the local market. Great for a quick lunch break with freshly baked goods, sandwiches and chilled beverages after shopping.",
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    ],
    location: {
      lat: 8.088,
      lng: 77.543,
      address: "Market Road, Kanyakumari",
    },
    priceRange: "₹100–300 per person",
    openingHours: "8:00 AM – 9:00 PM",
    popularDishes: ["Egg Sandwich", "Club Sandwich", "Cold Coffee", "Banana Cake"],
    rating: 4.0,
    totalReviews: 480,
    bestFor: "Quick Lunch, Shopping Break",
  },
  {
    id: 12,
    name: "Local Restaurant",
    cuisine: "South Indian, Tamil Nadu",
    description:
      "Beloved neighbourhood restaurant known for honest home-style cooking. Big servings, low prices, and a menu that changes daily based on the freshest ingredients.",
    imageUrl:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
    ],
    location: {
      lat: 8.089,
      lng: 77.541,
      address: "Town Centre, Kanyakumari",
    },
    priceRange: "₹120–280 per person",
    openingHours: "7:30 AM – 9:00 PM",
    popularDishes: ["Rice & Curry", "Sambar", "Rasam", "Banana Leaf Meals"],
    rating: 4.1,
    totalReviews: 760,
    bestFor: "Everyday Meals",
  },
  {
    id: 13,
    name: "Food Court",
    cuisine: "Multi-cuisine",
    description:
      "Busy food court near the wax museum with multiple stalls. Great for groups where everyone has different tastes — from North Indian to fast food to fresh juices.",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    ],
    location: {
      lat: 8.088,
      lng: 77.545,
      address: "Near Wax Museum, Kanyakumari",
    },
    priceRange: "₹150–400 per person",
    openingHours: "10:00 AM – 9:00 PM",
    popularDishes: ["Pav Bhaji", "Shawarma", "Fresh Juice", "Ice Cream"],
    rating: 3.9,
    totalReviews: 590,
    bestFor: "Quick Group Meals",
  },
];

// ─── Meal keyword detection ───────────────────────────────────────────────────
const MEAL_KEYWORDS = ["breakfast", "lunch", "dinner", "brunch", "supper", "meal", "eat", "food court", "canteen", "cafe", "restaurant", "hotel sea", "bakery"];

/** Returns true if the activity name describes a meal / food stop */
export const isMealActivity = (activityName) => {
  if (!activityName) return false;
  const lower = activityName.toLowerCase();
  return MEAL_KEYWORDS.some((kw) => lower.includes(kw));
};

// ─── Fuzzy restaurant lookup ─────────────────────────────────────────────────

/**
 * Given a full activity name like "Lunch at Palace Cafe", extract the part
 * after " at " and fuzzy-match it against the restaurant database.
 */
export const getRestaurantByActivity = (activityName) => {
  if (!activityName) return null;

  // 1. Strip common meal prefixes: "Breakfast at ", "Lunch at ", "Dinner at "
  const lower = activityName.toLowerCase();
  const atIdx = lower.indexOf(" at ");
  const restaurantName = atIdx !== -1 ? activityName.slice(atIdx + 4).trim() : activityName;

  // 2. Exact match (case-insensitive)
  const exact = restaurantsData.find(
    (r) => r.name.toLowerCase() === restaurantName.toLowerCase()
  );
  if (exact) return exact;

  // 3. Substring match
  const sub = restaurantsData.find(
    (r) =>
      restaurantName.toLowerCase().includes(r.name.toLowerCase()) ||
      r.name.toLowerCase().includes(restaurantName.toLowerCase())
  );
  if (sub) return sub;

  // 4. Word-intersection scoring (same pattern as masterPlacesData)
  const NOISE = new Set(["at", "the", "a", "an", "in", "of", "and", "or", "restaurant", "hotel"]);
  const words = (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 1 && !NOISE.has(w));

  const actWords = words(restaurantName);
  let best = null;
  let bestScore = 0;

  for (const r of restaurantsData) {
    const rWords = words(r.name);
    if (rWords.length === 0) continue;
    const matched = rWords.filter((rw) => actWords.some((aw) => aw === rw || aw.startsWith(rw) || rw.startsWith(aw))).length;
    const score = matched / rWords.length;
    if (score > bestScore && score >= 0.5) {
      bestScore = score;
      best = r;
    }
  }

  return best;
};
