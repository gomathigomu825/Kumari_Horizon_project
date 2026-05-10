const mongoose = require('mongoose');

const emergencyAlertSchema = new mongoose.Schema({
  location: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  status: {
    type: String,
    enum: ['active', 'resolved'],
    default: 'active'
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
});

module.exports = mongoose.model('EmergencyAlert', emergencyAlertSchema);
