const express = require('express');
const { check } = require('express-validator');
const reportController = require('../controllers/reportController');
const { uploadSingle } = require('../utils/fileUpload');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

// Apply authentication middleware to all routes
router.use(authenticate);

// @route   POST /api/reports
// @desc    Create a new report
// @access  Private
router.post(
  '/',
  [
    [
      check('title', 'Title is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      check('location', 'Location is required').exists(),
      check('location.latitude', 'Valid latitude is required').isFloat({ min: -90, max: 90 }),
      check('location.longitude', 'Valid longitude is required').isFloat({ min: -180, max: 180 }),
      check('imageUrl', 'Image URL is required').isURL()
    ]
  ],
  reportController.createReport
);

// @route   GET /api/reports
// @desc    Get all reports (with optional filters)
// @access  Private
router.get(
  '/',
  [
    (req, res, next) => {
      console.log('Fetching reports for user:', req.user?.id);
      next();
    }
  ],
  reportController.getReports
);

// @route   GET /api/reports/:id
// @desc    Get report by ID
// @access  Private
router.get(
  '/:id',
  [
    check('id', 'Valid report ID is required').isMongoId()
  ],
  reportController.getReportById
);

// @route   PUT /api/reports/:id
// @desc    Update report
// @access  Private
router.put(
  '/:id',
  [
    check('id', 'Valid report ID is required').isMongoId(),
    check('status', 'Invalid status').optional().isIn([
      'pending', 'under_review', 'verified', 'rejected', 'resolved'
    ]),
    check('priority', 'Invalid priority').optional().isIn(['low', 'medium', 'high'])
  ],
  reportController.updateReport
);

// @route   POST /api/reports/:id/comments
// @desc    Add comment to report
// @access  Private
router.post(
  '/:id/comments',
  [
    check('id', 'Valid report ID is required').isMongoId(),
    check('content', 'Comment content is required').not().isEmpty()
  ],
  reportController.addComment
);

// @route   POST /api/reports/upload
// @desc    Upload billboard image
// @access  Private
router.post(
  '/upload',
  [uploadSingle('image')],
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    // Construct the URL to access the uploaded file
    const imageUrl = `/uploads/${req.file.filename}`;
    
    res.json({
      success: true,
      imageUrl,
      filename: req.file.filename
    });
  }
);

module.exports = router;
