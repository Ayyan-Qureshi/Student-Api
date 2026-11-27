const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// poora student data update karne ke liye
router.put('/:id', async (req, res) => {
  try {
    const { name, email, age, course, city, isActive } = req.body;

    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age, course, city, isActive },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Student nahi mila' });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;