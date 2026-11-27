const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// naya student add karne ke liye
router.post('/', async (req, res) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();
    res.status(201).json(savedStudent);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Yeh email pehle se register hai' });
    }
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;