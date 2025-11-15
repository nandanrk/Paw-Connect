const mongoose = require('mongoose');

const AdoptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  pet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  experience: {
    type: String,
  },
  housing: {
    type: String,
    enum: ['House', 'Apartment', 'Condo', 'Other'],
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending',
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Adoption', AdoptionSchema);
