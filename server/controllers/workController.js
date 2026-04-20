const WorkSession = require('../models/WorkSession');

const startSession = async (req, res) => {
  try {
    // Check if user already has an active session
    const activeSession = await WorkSession.findOne({ 
      userId: req.user._id, 
      status: 'Working' 
    });

    if (activeSession) {
      return res.status(400).json({ message: 'You already have an active work session' });
    }

    const session = await WorkSession.create({
      userId: req.user._id,
      startTime: new Date()
    });

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const endSession = async (req, res) => {
  try {
    const activeSession = await WorkSession.findOne({ 
      userId: req.user._id, 
      status: 'Working' 
    });

    if (!activeSession) {
      return res.status(400).json({ message: 'No active session found' });
    }

    const endTime = new Date();
    const diffMs = endTime - activeSession.startTime;
    // Calculate total hours exactly
    const totalHours = diffMs / (1000 * 60 * 60);

    activeSession.endTime = endTime;
    activeSession.totalHours = totalHours;
    activeSession.status = 'Completed';

    await activeSession.save();

    res.json(activeSession);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReport = async (req, res) => {
  try {
    // Get last 7 days of sessions or general history
    const sessions = await WorkSession.find({ userId: req.user._id })
      .sort({ startTime: -1 })
      .limit(50); // Provide latest 50 sessions for history

    // Aggregating weekly data can be done here or in the frontend
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { startSession, endSession, getReport };
