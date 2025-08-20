const express = require('express');
const router = express.Router();
const Step = require('../models/Step');

// Add steps for a user
router.post('/', async (req, res) => {
  try {
    const { userId, steps, date } = req.body;
    const step = new Step({ userId, steps, date });
    await step.save();
    res.status(201).json(step);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get steps for a user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;
    
    let query = { userId };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const steps = await Step.find(query).sort({ date: 1 });
    res.json(steps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get daily steps summary
router.get('/:userId/daily', async (req, res) => {
  try {
    const { userId } = req.params;
    const { date } = req.query;
    
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const steps = await Step.findOne({
      userId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    });
    
    res.json(steps || { userId, steps: 0, date: startOfDay });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;