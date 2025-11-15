const express = require('express');
const router = express.Router();
const Adoption = require('../models/Adoption');
const Pet = require('../models/Pet');
const auth = require('../middleware/auth');

// @route   POST api/adoption
// @desc    Submit adoption application
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { petId, reason, experience, housing } = req.body;

    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ msg: 'Pet not found' });
    }

    // Prevent users from adopting their own pets
    if (pet.listedBy.toString() === req.user.id) {
      return res.status(400).json({ msg: 'You cannot adopt your own pet' });
    }

    if (pet.status !== 'Available') {
      return res.status(400).json({ msg: 'Pet is not available for adoption' });
    }

    const newAdoption = new Adoption({
      user: req.user.id,
      pet: petId,
      reason,
      experience,
      housing,
    });

    const adoption = await newAdoption.save();

    // Update pet status to Pending
    pet.status = 'Pending';
    await pet.save();

    res.json(adoption);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/adoption/user
// @desc    Get user's adoption applications
// @access  Private
router.get('/user', auth, async (req, res) => {
  try {
    const adoptions = await Adoption.find({ user: req.user.id })
      .populate('pet')
      .sort({ submittedAt: -1 });
    res.json(adoptions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/adoption/my-pets
// @desc    Get adoption requests for pets I listed
// @access  Private
router.get('/my-pets', auth, async (req, res) => {
  try {
    // Find all pets listed by this user
    const Pet = require('../models/Pet');
    const myPets = await Pet.find({ listedBy: req.user.id });
    const myPetIds = myPets.map(pet => pet._id);

    // Find all adoptions for those pets
    const adoptions = await Adoption.find({ pet: { $in: myPetIds } })
      .populate('user', 'name email phone')
      .populate('pet')
      .sort({ submittedAt: -1 });
    
    res.json(adoptions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/adoption/:id
// @desc    Update adoption status
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;
    
    const adoption = await Adoption.findById(req.params.id).populate('pet');
    
    if (!adoption) {
      return res.status(404).json({ msg: 'Adoption application not found' });
    }

    adoption.status = status;
    adoption.updatedAt = Date.now();
    await adoption.save();

    // Update pet status based on adoption status
    if (status === 'Approved') {
      adoption.pet.status = 'Adopted';
      await adoption.pet.save();
    } else if (status === 'Rejected') {
      adoption.pet.status = 'Available';
      await adoption.pet.save();
    }

    res.json(adoption);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
