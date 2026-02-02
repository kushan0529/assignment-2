const express = require('express');
const Annotation = require('../models/Annotation');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user's annotations
router.get('/', auth, async (req, res) => {
  try {
    const annotation = await Annotation.findOne({ userId: req.user._id });
    res.json(annotation?.rectangles || []);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Save/update annotations
router.put('/', auth, async (req, res) => {
  try {
    const { rectangles } = req.body;
    
    await Annotation.findOneAndUpdate(
      { userId: req.user._id },
      {
        userId: req.user._id,
        rectangles,
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    );
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
