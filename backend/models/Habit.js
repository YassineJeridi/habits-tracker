const mongoose = require('mongoose');

const dayStatusSchema = new mongoose.Schema({
  date: String, // e.g., '2025-07-25'
  status: { type: String, enum: ['success', 'fail', 'pending'], default: 'pending' }
});

const habitSchema = new mongoose.Schema({
  name: String,
  description: String,
  startDate: String,
  days: [dayStatusSchema]
});

module.exports = mongoose.model('Habit', habitSchema);