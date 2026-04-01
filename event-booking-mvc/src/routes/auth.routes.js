const router = require('express').Router();
const authController = require('../controllers/auth/auth.controller');
const { authLimiter } = require('../middlewares/rateLimitMiddleware');

router.post('/register', authLimiter, authController.register);
router.post('/login', authLimiter, authController.login);

module.exports = router;
