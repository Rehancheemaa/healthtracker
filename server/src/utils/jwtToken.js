const jwt = require('jsonwebtoken');
const ErrorResponse = require('./errorResponse');
const logger = require('./logger');

/**
 * Generate JWT token
 * @param {string} userId - User ID
 * @param {string} [role='user'] - User role
 * @returns {string} - JWT token
 */
const generateToken = (userId, role = 'user') => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '1d' }
  );
};

/**
 * Generate refresh token
 * @param {string} userId - User ID
 * @returns {string} - Refresh token
 */
const generateRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
  );
};

/**
 * Verify JWT token
 * @param {string} token - JWT token to verify
 * @param {boolean} [isRefreshToken=false] - Whether the token is a refresh token
 * @returns {Object} - Decoded token payload
 */
const verifyToken = (token, isRefreshToken = false) => {
  try {
    const secret = isRefreshToken 
      ? process.env.JWT_REFRESH_SECRET 
      : process.env.JWT_SECRET;
    
    return jwt.verify(token, secret);
  } catch (error) {
    logger.error('Token verification failed:', error);
    throw new ErrorResponse('Invalid or expired token', 401);
  }
};

/**
 * Get token from request headers or cookies
 * @param {Object} req - Express request object
 * @returns {string|null} - Token if found, null otherwise
 */
const getTokenFromRequest = (req) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  // Get token from cookie
  else if (req.cookies.token) {
    token = req.cookies.token;
  }

  return token;
};

module.exports = {
  generateToken,
  generateRefreshToken,
  verifyToken,
  getTokenFromRequest,
};