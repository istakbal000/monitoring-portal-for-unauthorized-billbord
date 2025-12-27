const PermittedBillboard = require('../models/PermittedBillboard');
const { validationResult } = require('express-validator');

// @route   POST /api/permitted-billboards
// @desc    Add a new permitted billboard
// @access  Private/Admin
exports.addPermittedBillboard = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const newBillboard = new PermittedBillboard(req.body);
    const billboard = await newBillboard.save();
    res.status(201).json(billboard);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Permit ID already exists.' });
    }
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   GET /api/permitted-billboards
// @desc    Get all permitted billboards
// @access  Private/Admin
exports.getPermittedBillboards = async (req, res) => {
  try {
    const billboards = await PermittedBillboard.find().sort({ createdAt: -1 });
    res.json(billboards);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   GET /api/permitted-billboards/:id
// @desc    Get a single permitted billboard by ID
// @access  Private/Admin
exports.getPermittedBillboardById = async (req, res) => {
  try {
    const billboard = await PermittedBillboard.findById(req.params.id);
    if (!billboard) {
      return res.status(404).json({ message: 'Permitted billboard not found' });
    }
    res.json(billboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   PUT /api/permitted-billboards/:id
// @desc    Update a permitted billboard
// @access  Private/Admin
exports.updatePermittedBillboard = async (req, res) => {
  try {
    let billboard = await PermittedBillboard.findById(req.params.id);
    if (!billboard) {
      return res.status(404).json({ message: 'Permitted billboard not found' });
    }

    billboard = await PermittedBillboard.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json(billboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   DELETE /api/permitted-billboards/:id
// @desc    Delete a permitted billboard
// @access  Private/Admin
exports.deletePermittedBillboard = async (req, res) => {
  try {
    const billboard = await PermittedBillboard.findById(req.params.id);
    if (!billboard) {
      return res.status(404).json({ message: 'Permitted billboard not found' });
    }

    await PermittedBillboard.findByIdAndDelete(req.params.id);

    res.json({ message: 'Permitted billboard removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
