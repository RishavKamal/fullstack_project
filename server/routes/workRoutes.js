const express = require('express');
const router = express.Router();
const { startSession, endSession, getReport } = require('../controllers/workController');
const { protect } = require('../middleware/authMiddleware');

router.post('/start', protect, startSession);
router.post('/end', protect, endSession);
router.get('/report', protect, getReport);

module.exports = router;
