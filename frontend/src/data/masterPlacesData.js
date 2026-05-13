import { placesData } from './placesData';

// Convert the newly enriched placesData array into an object map
// with the place name as the key to match the required schema
export const masterPlacesData = placesData.reduce((acc, place) => {
  acc[place.name] = place;
  return acc;
}, {});

// ─── Noise words to strip before matching ────────────────────────────────────
// These are common words the AI adds to activity names that aren't part of the
// actual place name (e.g. "Visit Sunrise Point" → "Sunrise Point").
const STOP_WORDS = new Set([
  'visit', 'explore', 'see', 'watch', 'enjoy', 'tour', 'experience',
  'head', 'check', 'morning', 'evening', 'afternoon',
  // NOTE: "sunrise" and "sunset" are intentionally NOT here —
  // they disambiguate "Sunrise Point" from "Sunset Point".
  'day', 'early', 'late', 'quick', 'short', 'guided', 'boat', 'ride',
  'at', 'the', 'a', 'an', 'in', 'of', 'by', 'to', 'and', 'or',
  'from', 'with', 'on', 'for', 'is', 'are', 'was', 'were', 'go', 'trip',
]);

/** Extract significant (non-noise) words from a string */
const getSignificantWords = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));

/**
 * Get place data by activity name with a 4-stage fuzzy match:
 *  1. Exact key match
 *  2. Case-insensitive exact match
 *  3. Full-substring match (original logic)
 *  4. Word-intersection scoring — handles AI-generated verbose names like
 *     "Visit Sunrise Point" or "Explore Vivekananda Rock Memorial"
 */
export const getPlaceDataByName = (placeName) => {
  if (!placeName) return null;

  // ── Stage 1: Exact key match ───────────────────────────────────────────────
  if (masterPlacesData[placeName]) return masterPlacesData[placeName];

  const lowerActivity = placeName.toLowerCase().trim();

  // ── Stage 2: Case-insensitive exact match ─────────────────────────────────
  for (const [key, value] of Object.entries(masterPlacesData)) {
    if (key.toLowerCase() === lowerActivity) return value;
  }

  // ── Stage 3: Full-substring match ─────────────────────────────────────────
  for (const [key, value] of Object.entries(masterPlacesData)) {
    const lk = key.toLowerCase();
    if (lowerActivity.includes(lk) || lk.includes(lowerActivity)) return value;
  }

  // ── Stage 4: Word-intersection scoring ────────────────────────────────────
  // Strip parenthetical text from place names (e.g. "Kanyakumari Beach (Triveni Sangam)"
  // → "Kanyakumari Beach") and compare significant words.
  const activityWords = getSignificantWords(placeName);

  let bestMatch = null;
  let bestScore = 0;

  if (activityWords.length > 0) {
    for (const [key, value] of Object.entries(masterPlacesData)) {
      // Remove parenthetical suffixes from the place name before scoring
      const cleanKey = key.replace(/\s*\(.*?\)\s*/g, '').trim();
      const placeWords = getSignificantWords(cleanKey);

      if (placeWords.length === 0) continue;

      // Count how many of the place's significant words are found in the activity
      const matchCount = placeWords.filter(pw =>
        activityWords.some(aw => aw === pw || aw.startsWith(pw) || pw.startsWith(aw))
      ).length;

      const score = matchCount / placeWords.length;

      // Require at least 50% of place-name words to match
      if (score > bestScore && score >= 0.5) {
        bestScore = score;
        bestMatch = value;
      }
    }
  }

  if (bestMatch) return bestMatch;

  // ── Fallback: return generic data (no id, so the caller handles it) ────────
  return {
    name: placeName,
    bestSeason: "October to March (Recommended)",
    timings: "Sunrise to Sunset",
    entryFee: "Contact local authorities",
    location: "Kanyakumari, Tamil Nadu",
    description: "Detailed information coming soon.",
    tips: ["Check local guidelines before visiting"],
    imageUrl: "https://images.unsplash.com/photo-1590050752117-23a9d7fc91db"
  };
};

// Helper function to get place data by ID
export const getPlaceDataById = (placeId) => {
  return Object.values(masterPlacesData).find(place => place.id === placeId);
};

// Get all places as array
export const getAllPlaces = () => {
  return Object.values(masterPlacesData);
};

