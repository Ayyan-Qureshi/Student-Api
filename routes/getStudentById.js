const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// id se ek student nikalne ke liye
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student nahi mila' });
    }
    res.status(200).json(student);
  } catch (err) {
    res.status(400).json({ message: 'Invalid ID ya server error' });
  }
});

module.exports = router;