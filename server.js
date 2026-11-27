const express = require('express');
const connectDB = require('./db/db');

const app = express();
app.use(express.json());

connectDB();

// routes
app.use('/api/students', require('./routes/postStudent'));
app.use('/api/students', require('./routes/getAllStudents'));
app.use('/api/students', require('./routes/getStudentById'));
app.use('/api/students', require('./routes/putStudent'));
app.use('/api/students', require('./routes/patchStudent'));
app.use('/api/students', require('./routes/deleteStudent'));

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server chal raha hai port ${PORT} par`);
});