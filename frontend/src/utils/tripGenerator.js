import { kanniyakumariDestinations } from '../data/kanniyakumariDestinations';
import { restaurants } from '../data/restaurants';

// Helper to calculate days between dates
const getDaysDiff = (start, end) => {
  const date1 = new Date(start);
  const date2 = new Date(end);
  const diffTime = Math.abs(date2 - date1);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

// Filter places/restaurants to those not yet used
const getAvailable = (pool, usedIds) => {
  return pool.filter(item => !usedIds.includes(item.id));
};

// Select a random item from array
const getRandom = (array) => {
  if (!array || array.length === 0) return null;
  return array[Math.floor(Math.random() * array.length)];
};

// Get a place avoiding peak hours if possible
const getPlaceAvoidingPeakHours = (availablePlaces, targetHour) => {
  const nonPeakPlaces = availablePlaces.filter(place => !place.peakHours.includes(targetHour));
  if (nonPeakPlaces.length > 0) {
    return getRandom(nonPeakPlaces);
  }
  // Fallback if all available places have this as peak hour (rare)
  return getRandom(availablePlaces);
};

// Generate a single day
export const generateSingleDay = (dayNum, dateStr, budget, usedPlaceIds, usedRestaurantIds, lastRegion = null) => {
  const dayActivities = [];
  const newUsedPlaces = [...usedPlaceIds];
  const newUsedRest = [...usedRestaurantIds];

  // Weather logic (mock)
  const weatherOptions = [
    { condition: 'Sunny', temp: '32°C' },
    { condition: 'Cloudy', temp: '29°C' },
    { condition: 'Partly Cloudy', temp: '30°C' },
    { condition: 'Clear', temp: '28°C' }
  ];
  const weather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];

  // --- MORNING (9:00 AM) ---
  let availMorning = getAvailable(kanniyakumariDestinations, newUsedPlaces).filter(p => p.type === 'morning');
  
  // Try to group by region if we had a lastRegion
  if (lastRegion && dayNum > 1 && availMorning.some(p => p.region === lastRegion)) {
      availMorning = availMorning.filter(p => p.region === lastRegion);
  }

  const morningPlace = getPlaceAvoidingPeakHours(availMorning, 10);
  if (morningPlace) {
    newUsedPlaces.push(morningPlace.id);
    dayActivities.push({
      id: `act_${Date.now()}_m`,
      type: 'morning',
      time: '9:00 AM - 12:00 PM',
      title: morningPlace.title,
      description: morningPlace.description,
      proTip: morningPlace.proTip,
      region: morningPlace.region
    });
  }

  const currentRegion = morningPlace ? morningPlace.region : (lastRegion || "Central");

  // --- LUNCH (1:00 PM) ---
  let availLunch = getAvailable(restaurants, newUsedRest).filter(r => r.type === 'lunch');
  // Try to match budget and region
  let optimalLunch = availLunch.filter(r => r.region === currentRegion && (budget === 'All' || r.budget === budget));
  if (optimalLunch.length === 0) optimalLunch = availLunch.filter(r => r.region === currentRegion); // Relax budget
  if (optimalLunch.length === 0) optimalLunch = availLunch; // Relax region

  const lunchPlace = getRandom(optimalLunch);
  if (lunchPlace) {
    newUsedRest.push(lunchPlace.id);
    dayActivities.push({
      id: `act_${Date.now()}_l`,
      type: 'lunch',
      time: '12:30 PM - 1:30 PM',
      title: lunchPlace.title,
      description: lunchPlace.description,
      proTip: lunchPlace.proTip,
      region: lunchPlace.region
    });
  }

  // --- AFTERNOON (2:30 PM) ---
  let availAfternoon = getAvailable(kanniyakumariDestinations, newUsedPlaces).filter(p => p.type === 'afternoon');
  let optimalAfternoon = availAfternoon.filter(p => p.region === currentRegion);
  if (optimalAfternoon.length === 0) optimalAfternoon = availAfternoon; // Fallback

  const afternoonPlace = getPlaceAvoidingPeakHours(optimalAfternoon, 15);
  if (afternoonPlace) {
    newUsedPlaces.push(afternoonPlace.id);
    dayActivities.push({
      id: `act_${Date.now()}_a`,
      type: 'afternoon',
      time: '2:30 PM - 5:00 PM',
      title: afternoonPlace.title,
      description: afternoonPlace.description,
      proTip: afternoonPlace.proTip,
      region: afternoonPlace.region
    });
  }

  const sunsetRegion = afternoonPlace ? afternoonPlace.region : currentRegion;

  // --- SUNSET (5:30 PM) ---
  let availSunset = getAvailable(kanniyakumariDestinations, newUsedPlaces).filter(p => p.type === 'sunset');
  let optimalSunset = availSunset.filter(p => p.region === sunsetRegion);
  if (optimalSunset.length === 0) optimalSunset = availSunset;

  const sunsetPlace = getPlaceAvoidingPeakHours(optimalSunset, 18);
  if (sunsetPlace) {
    newUsedPlaces.push(sunsetPlace.id);
    dayActivities.push({
      id: `act_${Date.now()}_s`,
      type: 'sunset',
      time: '5:30 PM - 7:00 PM',
      title: sunsetPlace.title,
      description: sunsetPlace.description,
      proTip: sunsetPlace.proTip,
      region: sunsetPlace.region
    });
  }

  // --- DINNER (7:30 PM) ---
  let availDinner = getAvailable(restaurants, newUsedRest).filter(r => r.type === 'dinner');
  const dinnerRegion = sunsetPlace ? sunsetPlace.region : sunsetRegion;
  
  let optimalDinner = availDinner.filter(r => r.region === dinnerRegion && (budget === 'All' || r.budget === budget));
  if (optimalDinner.length === 0) optimalDinner = availDinner.filter(r => r.region === dinnerRegion);
  if (optimalDinner.length === 0) optimalDinner = availDinner;

  const dinnerPlace = getRandom(optimalDinner);
  if (dinnerPlace) {
    newUsedRest.push(dinnerPlace.id);
    dayActivities.push({
      id: `act_${Date.now()}_d`,
      type: 'dinner',
      time: '7:30 PM onwards',
      title: dinnerPlace.title,
      description: dinnerPlace.description,
      proTip: dinnerPlace.proTip,
      region: dinnerPlace.region
    });
  }

  return {
    day: {
      day: dayNum,
      date: dateStr,
      weather: weather,
      activities: dayActivities
    },
    newUsedPlaces,
    newUsedRest,
    lastRegion: currentRegion
  };
};

export const generateItinerary = ({ startDate, endDate, travelers, style, interests, budget }) => {
  const duration = getDaysDiff(startDate, endDate);
  const start = new Date(startDate);
  
  const itineraryDays = [];
  let usedPlaceIds = [];
  let usedRestaurantIds = [];
  let lastRegion = null;

  for (let i = 0; i < duration; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + i);
    const dateStr = currentDate.toISOString().split('T')[0];

    const result = generateSingleDay(
      i + 1, 
      dateStr, 
      budget.split(' ')[0], // extracts 'Budget', 'Mid', 'Luxury'
      usedPlaceIds, 
      usedRestaurantIds,
      lastRegion
    );

    itineraryDays.push(result.day);
    usedPlaceIds = result.newUsedPlaces;
    usedRestaurantIds = result.newUsedRest;
    lastRegion = result.lastRegion;
  }

  let dailyRate = 2000;
  if (budget.includes('Mid')) dailyRate = 5000;
  if (budget.includes('Luxury')) dailyRate = 10000;

  return {
    startDate,
    endDate,
    travelers,
    style,
    interests,
    budgetCategory: budget,
    estimatedCostPerDay: `₹${dailyRate}`,
    days: itineraryDays,
    usedPlaceIds,
    usedRestaurantIds
  };
};
