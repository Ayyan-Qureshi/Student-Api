const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// student delete karne ke liye
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Student nahi mila' });
    }
    res.status(200).json({ message: 'Student delete ho gaya' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid ID ya server error' });
  }
});

module.exports = router;