const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify token
exports.authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.header('Authorization');
    
    if (!authHeader) {
      console.log('No Authorization header found');
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Check if token is in the format 'Bearer <token>'
    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.split(' ')[1] 
      : authHeader;

    if (!token) {
      console.log('No token found in Authorization header');
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Verify token
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
      req.user = decoded.user;
      console.log('User authenticated:', { userId: req.user.id, role: req.user.role });
      next();
    } catch (err) {
      console.error('Token verification failed:', {
        error: err.name,
        message: err.message,
        token: token.substring(0, 10) + '...' // Log first 10 chars of token for debugging
      });
      
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token has expired' });
      }
      
      return res.status(401).json({ message: 'Token is not valid' });
    }
  } catch (err) {
    console.error('Authentication error:', err);
    return res.status(500).json({ message: 'Server error during authentication' });
  }
};

// Middleware to check user role
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      console.log('No user found in request');
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      console.log(`User ${req.user.id} with role ${req.user.role} is not authorized for this route`);
      return res.status(403).json({
        message: `User role ${req.user.role} is not authorized to access this route`
      });
    }
    
    next();
  };
};
