const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  dailyGoal: {
    type: Number,
    default: 10000
  },
  notificationSettings: {
    enabled: {
      type: Boolean,
      default: true
    },
    startTime: {
      type: String,
      default: '09:00'
    },
    endTime: {
      type: String,
      default: '20:00'
    },
    interval: {
      type: Number,
      default: 60 // minutes
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);