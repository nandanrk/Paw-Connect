const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');
const auth = require('../middleware/auth');

// @route   GET api/pets
// @desc    Get all pets
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { species, status, search } = req.query;
    let query = {};

    if (species) query.species = species;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { breed: { $regex: search, $options: 'i' } },
      ];
    }

    const pets = await Pet.find(query).sort({ createdAt: -1 });
    res.json(pets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/pets/:id
// @desc    Get pet by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ msg: 'Pet not found' });
    }

    res.json(pet);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Pet not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/pets/user/:userId
// @desc    Get pets listed by a specific user
// @access  Public
router.get('/user/:userId', async (req, res) => {
  try {
    const pets = await Pet.find({ listedBy: req.params.userId }).sort({ createdAt: -1 });
    res.json(pets);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/pets
// @desc    Add new pet
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    console.log('Adding new pet for user:', req.user.id);
    console.log('Pet data received:', { ...req.body, image: req.body.image ? 'Image data present' : 'No image' });
    
    const newPet = new Pet({
      ...req.body,
      listedBy: req.user.id,
    });
    const pet = await newPet.save();
    console.log('Pet saved successfully:', pet._id);
    res.json(pet);
  } catch (err) {
    console.error('Error adding pet:', err.message);
    console.error('Full error:', err);
    res.status(500).json({ msg: 'Server Error: ' + err.message });
  }
});

// @route   PUT api/pets/:id
// @desc    Update pet
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!pet) {
      return res.status(404).json({ msg: 'Pet not found' });
    }

    res.json(pet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/pets/:id
// @desc    Delete pet
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({ msg: 'Pet not found' });
    }

    // Check if the user is the owner of the pet
    if (pet.listedBy.toString() !== req.user.id) {
      return res.status(403).json({ msg: 'Not authorized to delete this pet' });
    }

    await Pet.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Pet removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
