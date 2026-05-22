const mongoose = require('mongoose');
const dns = require('dns');

// Force Node to use Google DNS to bypass college network blocks
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Use environment variable for MongoDB Atlas URI. 
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://vaibhavi16yr_db_user:KLEcollege2026@cluster0.qf98bah.mongodb.net/exam_portal?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => console.error('Error connecting to MongoDB Atlas:', err));

module.exports = mongoose;
