const ErrorResponse = require('../utils/errorResponse');
const logger = require('../utils/logger');

/**
 * Error handler middleware
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log to console for development
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  // Log error to file
  logger.error(`${err.statusCode || 500} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    error = new ErrorResponse(message, 404);
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `Duplicate field value: ${field}. Please use another value.`;
    error = new ErrorResponse(message, 400);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = new ErrorResponse(message, 400);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    error = new ErrorResponse(message, 401);
  }

  // JWT expired
  if (err.name === 'TokenExpiredError') {
    const message = 'Token has expired';
    error = new ErrorResponse(message, 401);
  }

  // Multer file upload errors
  if (err.name === 'MulterError') {
    let message = 'File upload error';
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'File too large. Please upload a smaller file.';
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      message = 'Unexpected field in file upload';
    }
    error = new ErrorResponse(message, 400);
  }

  // Handle invalid JSON body
  if (err.type === 'entity.parse.failed') {
    const message = 'Invalid JSON body';
    error = new ErrorResponse(message, 400);
  }

  // Handle rate limiting errors
  if (err.statusCode === 429) {
    error = new ErrorResponse(err.message, 429);
  }

  // Handle CORS errors
  if (err.message === 'Not allowed by CORS') {
    error = new ErrorResponse('Not allowed by CORS', 403);
  }

  // Handle unhandled promise rejections
  if (err.name === 'MongooseServerSelectionError') {
    const message = 'Database connection error. Please try again later.';
    error = new ErrorResponse(message, 500);
  }

  // Log the full error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error Stack:', err.stack);
  }

  // Send error response
  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Server Error',
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
    ...(process.env.NODE_ENV === 'development' && { originalError: err })
  });
};

// Handle 404 - Not Found
exports.notFound = (req, res, next) => {
  next(new ErrorResponse(`Not Found - ${req.originalUrl}`, 404));
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  if (process.env.NODE_ENV === 'development') {
    console.error('Unhandled Rejection:', err);
  }
  // Close server & exit process
  // server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error(`Uncaught Exception: ${err.message}`);
  if (process.env.NODE_ENV === 'development') {
    console.error('Uncaught Exception:', err);
  }
  process.exit(1);
});

module.exports = errorHandler;
