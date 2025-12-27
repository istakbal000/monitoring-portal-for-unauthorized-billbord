const express = require('express');
const { check } = require('express-validator');
const permittedBillboardController = require('../controllers/permittedBillboardController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes in this file are protected and restricted to admins
router.use(authenticate, authorize('admin'));

// @route   POST /api/permitted-billboards
// @desc    Add a new permitted billboard
// @access  Private/Admin
router.post(
  '/',
  [
    check('permitId', 'Permit ID is required').not().isEmpty(),
    check('owner', 'Owner is required').not().isEmpty(),
    check('location.coordinates', 'Coordinates are required').isArray({ min: 2, max: 2 }),
    check('location.address', 'Address is required').not().isEmpty(),
    check('validFrom', 'Valid from date is required').isISO8601().toDate(),
    check('validUntil', 'Valid until date is required').isISO8601().toDate(),
  ],
  permittedBillboardController.addPermittedBillboard
);

// @route   GET /api/permitted-billboards
// @desc    Get all permitted billboards
// @access  Private/Admin
router.get('/', permittedBillboardController.getPermittedBillboards);

// @route   GET /api/permitted-billboards/:id
// @desc    Get a single permitted billboard by ID
// @access  Private/Admin
router.get('/:id', permittedBillboardController.getPermittedBillboardById);

// @route   PUT /api/permitted-billboards/:id
// @desc    Update a permitted billboard
// @access  Private/Admin
router.put('/:id', permittedBillboardController.updatePermittedBillboard);

// @route   DELETE /api/permitted-billboards/:id
// @desc    Delete a permitted billboard
// @access  Private/Admin
router.delete('/:id', permittedBillboardController.deletePermittedBillboard);

module.exports = router;
