const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  time: String,
  title: String,
  description: String,
  proTip: String,
  type: String // e.g., 'morning', 'lunch', 'afternoon', 'sunset', 'dinner'
});

const DaySchema = new mongoose.Schema({
  day: Number,
  date: Date,
  weather: {
    condition: String,
    temp: String
  },
  activities: [ActivitySchema]
});

const ItinerarySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  travelers: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  style: {
    type: String,
    enum: ['Relaxed', 'Moderate', 'Intensive'],
    required: true
  },
  interests: {
    type: [String],
    required: true
  },
  budgetCategory: {
    type: String,
    required: true
  },
  estimatedCostPerDay: {
    type: String,
    required: true
  },
  days: [DaySchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Itinerary', ItinerarySchema);
