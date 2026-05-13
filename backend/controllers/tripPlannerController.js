const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const Itinerary = require('../models/Itinerary');

// Pre-defined attractions database
const attractions = {
  day1: [
    { time: "5:30 AM", activity: "Sunrise at Kanyakumari Beach", duration: "1 hour", tip: "Arrive by 5:15 AM for best spot" },
    { time: "7:00 AM", activity: "Breakfast at Hotel Sea View", duration: "45 min", cost: 200 },
    { time: "8:00 AM", activity: "Vivekananda Rock Memorial", duration: "2 hours", cost: 20, tip: "Take first ferry" },
    { time: "10:30 AM", activity: "Thiruvalluvar Statue", duration: "1 hour", cost: 20 },
    { time: "12:00 PM", activity: "Lunch at Sunset Restaurant", duration: "1 hour", cost: 300 },
    { time: "2:00 PM", activity: "Bhagavathy Amman Temple", duration: "1.5 hours", cost: 0 },
    { time: "4:00 PM", activity: "Gandhi Mandapam", duration: "1 hour", cost: 5 },
    { time: "5:30 PM", activity: "Sunset at Kanyakumari Beach", duration: "1 hour", tip: "Best sunset view" },
    { time: "7:00 PM", activity: "Dinner at Beach Resort", duration: "1.5 hours", cost: 400 }
  ],
  day2: [
    { time: "8:00 AM", activity: "Breakfast at Hotel", duration: "45 min", cost: 200 },
    { time: "9:00 AM", activity: "Padmanabhapuram Palace", duration: "3 hours", cost: 50, tip: "Hire a guide" },
    { time: "12:30 PM", activity: "Lunch at Palace Cafe", duration: "1 hour", cost: 350 },
    { time: "2:00 PM", activity: "Vattakottai Fort", duration: "2 hours", cost: 10, tip: "Great for photos" },
    { time: "4:30 PM", activity: "Chothavilai Beach", duration: "1.5 hours", cost: 0 },
    { time: "6:30 PM", activity: "Dinner at Beach Shack", duration: "1.5 hours", cost: 450 }
  ],
  day3: [
    { time: "8:00 AM", activity: "Suchindram Temple", duration: "2 hours", cost: 10, tip: "See musical pillars" },
    { time: "10:30 AM", activity: "Breakfast at Temple Canteen", duration: "45 min", cost: 150 },
    { time: "11:30 AM", activity: "Mathur Aqueduct", duration: "1.5 hours", cost: 0 },
    { time: "1:30 PM", activity: "Lunch at Local Restaurant", duration: "1 hour", cost: 200 },
    { time: "3:00 PM", activity: "Tirparappu Waterfalls", duration: "2 hours", cost: 20 },
    { time: "6:00 PM", activity: "Dinner at Hotel Tamil Nadu", duration: "1.5 hours", cost: 350 }
  ],
  day4: [
    { time: "9:00 AM", activity: "Kanyakumari Wax Museum", duration: "2 hours", cost: 100 },
    { time: "11:30 AM", activity: "Government Museum", duration: "1.5 hours", cost: 15 },
    { time: "1:30 PM", activity: "Lunch at Food Court", duration: "1 hour", cost: 250 },
    { time: "3:00 PM", activity: "Baywatch Water Park", duration: "3 hours", cost: 300 },
    { time: "7:00 PM", activity: "Dinner at Seafood Shack", duration: "1.5 hours", cost: 500 }
  ],
  day5: [
    { time: "8:00 AM", activity: "St. Xavier's Church", duration: "1.5 hours", cost: 0 },
    { time: "10:00 AM", activity: "Local Market Shopping", duration: "2 hours", cost: 500 },
    { time: "12:30 PM", activity: "Lunch at Bakery & Cafe", duration: "1 hour", cost: 250 },
    { time: "2:00 PM", activity: "Kanyakumari Fishing Harbor", duration: "1.5 hours", cost: 0 },
    { time: "4:00 PM", activity: "Light House Visit", duration: "1 hour", cost: 20 },
    { time: "6:30 PM", activity: "Dinner at Harbor View", duration: "1.5 hours", cost: 450 }
  ]
};

// Budget multipliers
const budgetMultipliers = {
  budget: 0.7,
  mid: 1,
  luxury: 1.8
};

// Pace multipliers (number of activities per day)
const paceSettings = {
  relaxed: { startHour: 9, endHour: 18, maxActivities: 5 },
  moderate: { startHour: 8, endHour: 20, maxActivities: 7 },
  intensive: { startHour: 7, endHour: 21, maxActivities: 9 }
};

exports.generateItinerary = asyncHandler(async (req, res, next) => {
    const { startDate, endDate, travelers, style, budget, interests } = req.body;
    
    // Fallback default date string parsing if startDate is just duration.
    let start = new Date();
    let end = new Date();
    let daysToGenerate = 3;

    if (startDate && endDate) {
        start = new Date(startDate);
        end = new Date(endDate);
        const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        daysToGenerate = Math.min(totalDays, 7);
    } else if (req.body.duration) {
        daysToGenerate = Math.min(parseInt(req.body.duration, 10) || 3, 7);
    }
    
    const itinerary = [];
    let totalCost = 0;
    
    for (let i = 0; i < daysToGenerate; i++) {
      const dayNum = (i % 5) + 1; // Cycle through day templates (1-5)
      const dayActivities = attractions[`day${dayNum}`];
      
      // Apply pace filter (limit activities based on pace)
      const pace = paceSettings[style] || paceSettings.moderate;
      const filteredActivities = dayActivities.slice(0, pace.maxActivities);
      
      // Apply budget multiplier to costs
      const multiplier = budgetMultipliers[budget] || 1;
      const activitiesWithCost = filteredActivities.map(activity => ({
        ...activity,
        cost: activity.cost ? Math.round(activity.cost * multiplier) : 0
      }));
      
      // Calculate day cost
      const dayCost = activitiesWithCost.reduce((sum, act) => sum + (act.cost || 0), 0);
      totalCost += dayCost;
      
      // Format date
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);
      
      itinerary.push({
        day: i + 1,
        date: currentDate.toLocaleDateString('en-IN', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        activities: activitiesWithCost,
        dayCost: dayCost,
        theme: getDayTheme(i)
      });
    }
    
    // Apply group discount for more travelers
    const travelerCount = parseInt(travelers, 10) || 2;
    const groupDiscount = travelerCount > 2 ? 0.9 : 1;
    totalCost = Math.round(totalCost * groupDiscount);
    
    res.status(200).json({
      success: true,
      itinerary: {
        startDate,
        endDate,
        totalDays: daysToGenerate,
        totalCost,
        costPerPerson: Math.round(totalCost / travelerCount),
        travelers: travelerCount,
        travelStyle: style,
        budget,
        days: itinerary,
        weather: getWeatherForecast(),
        packingTips: getPackingTips(style),
        localTips: getLocalTips()
      }
    });
});

// Helper functions
function getDayTheme(dayIndex) {
  const themes = ['Spiritual & Sunrise', 'Heritage & History', 'Nature & Temples', 'Fun & Shopping', 'Coastal & Relaxation'];
  return themes[dayIndex % themes.length];
}

function getWeatherForecast() {
  return {
    summary: "Pleasant weather expected during your visit",
    temperature: "28-32°C",
    condition: "Partly cloudy",
    advice: "Carry sunscreen and hat"
  };
}

function getPackingTips(style) {
  const tips = [
    "Comfortable walking shoes",
    "Light cotton clothes",
    "Sunscreen and hat",
    "Camera for photos"
  ];
  if (style === 'intensive') {
    tips.push("Energy bars", "Power bank");
  }
  return tips;
}

function getLocalTips() {
  return [
    "Book ferry tickets early for Vivekananda Rock",
    "Try local seafood at beachside restaurants",
    "Visit temples before 10 AM to avoid crowds",
    "Carry cash for small purchases"
  ];
}

exports.getTripSuggestions = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    suggestions: [
      "Visit Vivekananda Rock Memorial at sunrise",
      "Try local banana chips at Kanyakumari market",
      "Book Padmanabhapuram Palace tour in advance",
      "Carry umbrella during monsoon season"
    ]
  });
});

// @desc    Save User Itinerary
// @route   POST /api/trip-planner/save
// @access  Private
exports.saveItinerary = asyncHandler(async (req, res, next) => {
  req.body.user = req.user.id;
  const itinerary = await Itinerary.create(req.body);
  
  res.status(201).json({
    success: true,
    data: itinerary
  });
});

// @desc    Get logged in user itineraries
// @route   GET /api/trip-planner
// @access  Private
exports.getUserItineraries = asyncHandler(async (req, res, next) => {
  const itineraries = await Itinerary.find({ user: req.user.id }).sort('-createdAt');
  
  res.status(200).json({
    success: true,
    count: itineraries.length,
    data: itineraries
  });
});
