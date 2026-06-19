const express = require('express');
const router = express.Router();
const Result = require('../models/Result');
const { protect } = require('../middleware/authMiddleware');

// Submit result
router.post('/submit', async (req, res) => {
  try {
    const { quizId, email, score, total } = req.body;

    const existing = await Result.findOne({ quiz: quizId, email });
    if (existing) return res.status(400).json({ message: 'You have already taken this quiz' });

    const result = await Result.create({ quiz: quizId, email, score, total });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all results for a quiz (admin only)
router.get('/:quizId', protect, async (req, res) => {
  try {
    const results = await Result.find({ quiz: req.params.quizId });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;