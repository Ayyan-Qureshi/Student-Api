const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// saare students lane ke liye
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;