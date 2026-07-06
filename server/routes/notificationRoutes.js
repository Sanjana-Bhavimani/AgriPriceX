const express = require('express');
const router = express.Router();
const {
  createNotification, getUserNotifications, markAsRead,
  markAllRead, getAllNotifications, deleteNotification
} = require('../controllers/notificationController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, getUserNotifications);
router.post('/', protect, admin, createNotification);
router.get('/all', protect, admin, getAllNotifications);
router.put('/mark-all-read', protect, markAllRead);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, admin, deleteNotification);

module.exports = router;
