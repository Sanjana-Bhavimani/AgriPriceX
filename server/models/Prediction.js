const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  crop: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  season: {
    type: String,
    enum: ['kharif', 'rabi', 'annual'],
    required: true
  },
  month: {
    type: Number,
    min: 1,
    max: 12
  },
  year: {
    type: Number
  },
  predictedPrice: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    default: '₹/quintal'
  },
  priceRange: {
    min: Number,
    max: Number,
    minMonth: String,
    maxMonth: String
  },
  sixMonthForecast: [{
    month: String,
    price: Number,
    change: Number
  }]
}, { timestamps: true });

module.exports = mongoose.model('Prediction', predictionSchema);
