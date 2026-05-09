const express = require('express');
const { generateItinerary, saveItinerary, getUserItineraries } = require('../controllers/tripPlannerController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/generate', generateItinerary);
router.post('/save', protect, saveItinerary);
router.get('/', protect, getUserItineraries);

module.exports = router;
