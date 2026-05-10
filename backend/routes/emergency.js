const express = require('express');
const router = express.Router();
const EmergencyAlert = require('../models/EmergencyAlert');

// POST /api/emergency
router.post('/', async (req, res) => {
  try {
    const { lat, lng } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'Location coordinates are required' });
    }

    const alert = new EmergencyAlert({
      location: { lat, lng }
    });

    await alert.save();

    res.status(201).json({
      message: 'Emergency alert received. Help is on the way.',
      alertId: alert._id
    });
  } catch (error) {
    console.error('Error processing emergency alert:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
