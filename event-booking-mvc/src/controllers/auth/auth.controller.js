const { registerUser, loginUser } = require('../../services/authService');

async function register(req, res, next) {
  try {
    const result = await registerUser(req.body);
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      ...result
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const result = await loginUser(req.body);
    res.json({
      success: true,
      message: 'Login successful',
      ...result
    });
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
}

module.exports = { register, login };
