const mongoose = require('mongoose');
const Student = require('../models/Student');

const MONGO_URI =
  'mongodb+srv://qureshi567pppp_db_user:<db-password>@cluster0.ymciu5e.mongodb.net/';

  const initialStudents = [
  {
    name: 'Ali Khan',
    email: 'ali.khan@gmail.com',
    age: 22,
    course: 'MERN Stack',
    city: 'Karachi'
  },
  {
    name: 'Sara Ahmed',
    email: 'sara.ahmed@gmail.com',
    age: 21,
    course: 'Python & Data Science',
    city: 'Lahore'
  },
  {
    name: 'Hamza Malik',
    email: 'hamza.malik@gmail.com',
    age: 24,
    course: 'Web Development',
    city: 'Islamabad'
  },
  {
    name: 'Usman Raza',
    email: 'usman.raza@gmail.com',
    age: 23,
    course: 'Mobile App Dev',
    city: 'Faisalabad'
  }
];

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');

    const count = await Student.countDocuments();
    if (count === 0) {
      await Student.insertMany(initialStudents);
      console.log('Sample students successfully inserted!');
    }
  } catch (err) {
    console.log('DB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;