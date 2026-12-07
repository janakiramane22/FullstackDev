const express = require('express');
const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
} = require('../controllers/authController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.get('/me', protect, requireAdmin, getAdminProfile);

module.exports = router;
