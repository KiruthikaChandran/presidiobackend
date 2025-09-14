const express = require('express');
const connectDB = require('./config/db_config');
const User = require('./models/user');
//const data = require('./data/sample.json');
const userRoutes = require('./routes/users');

require('dotenv').config();
const app = express();
app.use(express.json());


connectDB();
app.use('/api/users', userRoutes);
//app.get('/', (req, res) => {
  //  res.send('Kiruthika Chandran CEO of ReeBook');
//});

//app.get('/about', (req, res) => {
//    res.json(data);
//});

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log('Server is running on port ${PORT}');
});
const fs = require('fs');
const path = require('path');