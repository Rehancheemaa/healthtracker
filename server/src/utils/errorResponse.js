/**
 * Custom Error class to handle API errors
 * @extends Error
 */
class ErrorResponse extends Error {
  /**
   * Create a new ErrorResponse
   * @param {string} message - Error message
   * @param {number} statusCode - HTTP status code
   */
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    // Capture stack trace, excluding constructor call from it
    Error.captureStackTrace(this, this.constructor);
  }

  /**
   * Create a 400 Bad Request error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static badRequest(message = 'Bad Request') {
    return new ErrorResponse(message, 400);
  }

  /**
   * Create a 401 Unauthorized error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static unauthorized(message = 'Unauthorized') {
    return new ErrorResponse(message, 401);
  }

  /**
   * Create a 403 Forbidden error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static forbidden(message = 'Forbidden') {
    return new ErrorResponse(message, 403);
  }

  /**
   * Create a 404 Not Found error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static notFound(message = 'Resource not found') {
    return new ErrorResponse(message, 404);
  }

  /**
   * Create a 409 Conflict error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static conflict(message = 'Conflict') {
    return new ErrorResponse(message, 409);
  }

  /**
   * Create a 422 Unprocessable Entity error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static unprocessable(message = 'Unprocessable Entity') {
    return new ErrorResponse(message, 422);
  }

  /**
   * Create a 500 Internal Server Error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static internal(message = 'Internal Server Error') {
    return new ErrorResponse(message, 500);
  }

  /**
   * Create a 503 Service Unavailable error
   * @param {string} message - Error message
   * @returns {ErrorResponse}
   */
  static serviceUnavailable(message = 'Service Unavailable') {
    return new ErrorResponse(message, 503);
  }

  /**
   * Create a validation error from Mongoose validation error
   * @param {Error} error - Mongoose validation error
   * @returns {ErrorResponse}
   */
  static validationError(error) {
    const message = Object.values(error.errors)
      .map(err => err.message)
      .join('. ');
    return new ErrorResponse(`Validation Error: ${message}`, 400);
  }

  /**
   * Convert error to JSON
   * @returns {Object} - JSON representation of the error
   */
  toJSON() {
    return {
      status: this.status,
      statusCode: this.statusCode,
      message: this.message,
      ...(process.env.NODE_ENV === 'development' && { stack: this.stack })
    };
  }
}

module.exports = ErrorResponse;
