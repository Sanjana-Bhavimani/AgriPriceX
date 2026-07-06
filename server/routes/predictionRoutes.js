const express = require('express');
const router = express.Router();
const { predict, getUserHistory, getAllHistory, getPredictionStats, getForecast } = require('../controllers/predictionController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, predict);
router.get('/forecast/:crop', protect, getForecast);   // 6-month forecast chart
router.get('/history', protect, getUserHistory);
router.get('/history/all', protect, admin, getAllHistory);
router.get('/stats', protect, getPredictionStats);

module.exports = router;
