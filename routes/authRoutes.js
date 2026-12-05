const express = require('express');
const controller = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/signup', authLimiter, controller.signup);
router.post('/login', authLimiter, controller.login);
router.get('/me', authenticate, controller.me);

module.exports = router;