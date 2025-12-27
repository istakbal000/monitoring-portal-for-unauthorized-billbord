const express = require('express');
const { check } = require('express-validator');
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users
// @desc    Get all users (admins and inspectors)
// @access  Private/Admin
router.get(
  '/',
  [authenticate, authorize('admin')],
  userController.getUsers
);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private/Admin
router.get(
  '/:id',
  [authenticate, authorize('admin')],
  userController.getUserById
);

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private/Admin
router.put(
  '/:id',
  [
    authenticate,
    authorize('admin'),
    [
      check('name', 'Name is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('role', 'Invalid role').optional().isIn(['admin', 'inspector', 'public'])
    ]
  ],
  userController.updateUser
);

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete(
  '/:id',
  [authenticate, authorize('admin')],
  userController.deleteUser
);

module.exports = router;
