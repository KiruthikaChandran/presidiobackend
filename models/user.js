const mongoose = require('mongoose');
//require('dotenv').config();
const userSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    dob: String,
    email: {type: String, unique: true,required:true  },
    phone: String,
    location: String,
    company: String
});

module.exports = mongoose.model('User', userSchema);