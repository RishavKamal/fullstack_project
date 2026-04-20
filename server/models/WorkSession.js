const mongoose = require('mongoose');

const workSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date
  },
  totalHours: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Working', 'Completed'],
    default: 'Working'
  }
}, { timestamps: true });

const WorkSession = mongoose.model('WorkSession', workSessionSchema);
module.exports = WorkSession;
