const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  species: {
    type: String,
    required: true,
    enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'],
  },
  breed: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female'],
    required: true,
  },
  size: {
    type: String,
    enum: ['Small', 'Medium', 'Large'],
  },
  color: {
    type: String,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: 'default-pet.jpg',
  },
  vaccinated: {
    type: Boolean,
    default: false,
  },
  neutered: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ['Available', 'Pending', 'Adopted'],
    default: 'Available',
  },
  listedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Pet', PetSchema);
