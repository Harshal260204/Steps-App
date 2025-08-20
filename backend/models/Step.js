const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  steps: {
    type: Number,
    required: true,
    default: 0
  },
  date: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Index for faster queries
stepSchema.index({ userId: 1, date: 1 });

module.exports = mongoose.model('Step', stepSchema);