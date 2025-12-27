const mongoose = require('mongoose');

const permittedBillboardSchema = new mongoose.Schema({
  permitId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    description: 'Official permit or license number for the billboard.'
  },
  owner: {
    type: String,
    required: true,
    trim: true,
    description: 'Name of the company or individual owning the billboard.'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    },
    address: {
      type: String,
      required: true,
      trim: true
    }
  },
  validFrom: {
    type: Date,
    required: true,
    description: 'The date the permit becomes valid.'
  },
  validUntil: {
    type: Date,
    required: true,
    description: 'The date the permit expires.'
  },
  isActive: {
    type: Boolean,
    default: true,
    description: 'Indicates if the permit is currently active.'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create a 2dsphere index for efficient geospatial queries
permittedBillboardSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('PermittedBillboard', permittedBillboardSchema);
