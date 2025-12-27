const Report = require('../models/Report');
const Comment = require('../models/Comment');
const { validationResult } = require('express-validator');

// @route   POST /api/reports
// @desc    Create a new report
// @access  Private
exports.createReport = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, location, imageUrl } = req.body;

  try {
    const newReport = new Report({
      title,
      description,
      location: {
        type: 'Point',
        coordinates: [location.longitude, location.latitude],
        address: location.address
      },
      imageUrl,
      reporter: req.user.id
    });

    const report = await newReport.save();
    res.status(201).json(report);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   GET /api/reports
// @desc    Get all reports with filters
// @access  Private
exports.getReports = async (req, res) => {
  try {
    const { status, priority, reporter, assignedTo } = req.query;
    
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (reporter) filter.reporter = reporter;
    if (assignedTo) filter.assignedTo = assignedTo;

    // If user is not admin, only show their reports or public reports
    if (req.user.role !== 'admin') {
      filter.$or = [
        { reporter: req.user.id },
        { assignedTo: req.user.id },
        { status: 'verified' }
      ];
    }

    const reports = await Report.find(filter)
      .populate('reporter', ['name', 'email'])
      .populate('assignedTo', ['name', 'email'])
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   GET /api/reports/:id
// @desc    Get report by ID
// @access  Private
exports.getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id)
      .populate('reporter', ['name', 'email'])
      .populate('assignedTo', ['name', 'email'])
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name email role'
        },
        options: { sort: { createdAt: -1 } }
      });

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Check if user has permission to view this report
    if (
      req.user.role !== 'admin' && 
      report.reporter._id.toString() !== req.user.id &&
      (report.assignedTo && report.assignedTo._id.toString() !== req.user.id)
    ) {
      return res.status(403).json({ message: 'Not authorized to view this report' });
    }

    res.json(report);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Report not found' });
    }
    res.status(500).send('Server error');
  }
};

// @route   PUT /api/reports/:id
// @desc    Update report
// @access  Private
exports.updateReport = async (req, res) => {
  try {
    const { title, description, status, priority, assignedTo, isPermitted, verificationNotes } = req.body;
    
    let report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Authorization check
    if (req.user.role !== 'admin' && report.reporter.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this report' });
    }

    const oldStatus = report.status;

    // Update fields
    if (title) report.title = title;
    if (description) report.description = description;
    
    // Only admins and inspectors can change status, priority, etc.
    if (['admin', 'inspector'].includes(req.user.role)) {
      if (status) report.status = status;
      if (priority) report.priority = priority;
      if (assignedTo) report.assignedTo = assignedTo;
      if (isPermitted !== undefined) report.isPermitted = isPermitted;
      if (verificationNotes) report.verificationNotes = verificationNotes;
    }

    // If status was changed, log it as a comment
    if (status && status !== oldStatus) {
      const statusComment = new Comment({
        content: `Status changed from ${oldStatus} to ${status}`,
        author: req.user.id,
        report: report._id,
        isStatusUpdate: true,
        statusChange: { from: oldStatus, to: status }
      });
      await statusComment.save();
      report.comments.push(statusComment._id);
    }

    const updatedReport = await report.save();

    res.json(updatedReport);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @route   POST /api/reports/:id/comments
// @desc    Add comment to report
// @access  Private
exports.addComment = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const report = await Report.findById(req.params.id);
    
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Check if user has permission to comment on this report
    if (
      req.user.role !== 'admin' && 
      report.reporter.toString() !== req.user.id &&
      (report.assignedTo && report.assignedTo.toString() !== req.user.id)
    ) {
      return res.status(403).json({ message: 'Not authorized to comment on this report' });
    }

    const newComment = new Comment({
      content: req.body.content,
      author: req.user.id,
      report: report._id
    });

    const comment = await newComment.save();
    
    // Add comment to report
    report.comments.push(comment._id);
    await report.save();

    // Populate author info before sending response
    await comment.populate('author', ['name', 'email', 'role']);
    
    res.status(201).json(comment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
