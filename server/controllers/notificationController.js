const Notification = require('../models/Notification');

// @desc    Create notification (admin)
// @route   POST /api/notifications
exports.createNotification = async (req, res) => {
  try {
    const { title, message, type, recipients, targetUsers } = req.body;

    if (!title || !message) {
      return res.status(400).json({ success: false, message: 'Title and message are required' });
    }

    const notification = await Notification.create({
      title, message, type: type || 'info',
      recipients: recipients || 'all',
      targetUsers: targetUsers || [],
      createdBy: req.user._id
    });

    res.status(201).json({ success: true, message: 'Notification sent', notification });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get notifications for current user
// @route   GET /api/notifications
exports.getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [
        { recipients: 'all' },
        { recipients: 'specific', targetUsers: req.user._id }
      ]
    }).sort({ createdAt: -1 }).limit(50);

    const notificationsWithReadStatus = notifications.map(n => ({
      ...n.toObject(),
      isRead: n.readBy.includes(req.user._id)
    }));

    const unreadCount = notificationsWithReadStatus.filter(n => !n.isRead).length;

    res.json({ success: true, notifications: notificationsWithReadStatus, unreadCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { readBy: req.user._id } },
      { new: true }
    );
    if (!notification) return res.status(404).json({ success: false, message: 'Notification not found' });
    res.json({ success: true, message: 'Marked as read' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Mark all as read
// @route   PUT /api/notifications/mark-all-read
exports.markAllRead = async (req, res) => {
  try {
    await Notification.updateMany(
      {
        $or: [
          { recipients: 'all' },
          { recipients: 'specific', targetUsers: req.user._id }
        ],
        readBy: { $ne: req.user._id }
      },
      { $addToSet: { readBy: req.user._id } }
    );
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all notifications (admin)
// @route   GET /api/notifications/all
exports.getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, notifications });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete notification (admin)
// @route   DELETE /api/notifications/:id
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) return res.status(404).json({ success: false, message: 'Notification not found' });
    res.json({ success: true, message: 'Notification deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
