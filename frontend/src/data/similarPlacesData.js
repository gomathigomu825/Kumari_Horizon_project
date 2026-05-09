/**
 * Relationships between places to suggest similar attractions.
 * Keys are place IDs, values are arrays of similar place IDs.
 */
export const similarPlacesData = {
  // Religious Sites
  1: [2, 3, 4, 8, 27], // Vivekananda -> Bhagavathy Amman, Thiruvalluvar, Suchindram, Ransom, Kanya Kumari
  2: [1, 3, 8, 27],
  3: [1, 2, 8],
  4: [9, 7, 10],
  5: [8, 26, 45],
  6: [28, 32],
  7: [4, 9],
  8: [1, 2, 5],
  9: [4, 7],
  10: [33, 40],

  // Nature
  11: [12, 22, 19], // Sunrise -> Sunset, Beach, View point
  12: [11, 22, 20],
  13: [24, 12, 17],
  14: [23, 15, 42],
  15: [29, 49, 50],
  16: [17, 18, 22],
  17: [16, 18, 13],
  18: [16, 17, 22],
  19: [20, 21, 11],
  20: [19, 21, 12],
  21: [19, 20, 11],
  22: [11, 12, 16],

  // Historical
  23: [14, 25, 31],
  24: [13, 25, 26],
  25: [23, 24, 13],
  26: [5, 24, 25],
  27: [1, 2, 4],
  28: [6, 32, 31],
  29: [15, 49, 50],
  30: [10, 33, 40],

  // Parks
  31: [32, 35, 36],
  32: [31, 34, 6],
  33: [10, 30, 40],
  34: [32, 35],
  35: [31, 34],
  36: [31, 35],

  // Excursions
  37: [38, 39, 43],
  38: [37, 44, 17],
  39: [40, 48, 50],
  40: [39, 41, 48],
  41: [47, 49, 50],
  42: [47, 41, 49],
  43: [37, 42, 44],
  44: [38, 43, 46],
  45: [5, 46, 26],
  46: [44, 45, 27],
  47: [41, 42, 49],
  48: [39, 40, 49],
  49: [15, 29, 50],
  50: [15, 29, 49],

  // Cultural
  51: [52, 31],
  52: [51, 41, 49]
};

/**
 * Helper to get similar places based on ID and category
 */
export const getSimilarPlaces = (placeId, category, allPlaces) => {
  const similarIds = similarPlacesData[placeId] || [];
  
  // If no predefined similar places, find by category
  if (similarIds.length === 0) {
    return allPlaces
      .filter(p => p.category === category && p.id !== placeId)
      .slice(0, 4);
  }

  return allPlaces.filter(p => similarIds.includes(p.id));
};
