const express = require('express');
const router = express.Router();
const { getAllUsers, getUser, updateUser, deleteUser, getStats } = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

router.get('/stats', protect, admin, getStats);
router.get('/', protect, admin, getAllUsers);
router.get('/:id', protect, admin, getUser);
router.put('/:id', protect, admin, updateUser);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;
