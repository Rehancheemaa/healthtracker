const jwt = require('jsonwebtoken');
const ErrorResponse = require('../utils/errorResponse');
const User = require('../models/User');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  // Get token from cookie
  else if (req.cookies.token) {
    token = req.cookies.token;
  }

  // Check if token exists
  if (!token) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from the token
    req.user = await User.findById(decoded.id).select('-password');
    
    if (!req.user) {
      return next(new ErrorResponse('User not found', 404));
    }

    // Check if user is active
    if (!req.user.isActive) {
      return next(new ErrorResponse('User account is inactive', 401));
    }

    next();
  } catch (err) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }
};

// Grant access to specific roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `User role ${req.user.role} is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};

// Check if user is the owner of the resource
const checkOwnership = (model, paramName = 'id') => {
  return async (req, res, next) => {
    try {
      const resource = await model.findById(req.params[paramName]);
      
      if (!resource) {
        return next(new ErrorResponse('Resource not found', 404));
      }

      // Check if user is admin or the owner of the resource
      if (resource.user && resource.user.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(
          new ErrorResponse('Not authorized to update this resource', 403)
        );
      }

      // If the resource doesn't have a user field but has a different owner field
      if (!resource.user && resource.owner && resource.owner.toString() !== req.user.id && req.user.role !== 'admin') {
        return next(
          new ErrorResponse('Not authorized to update this resource', 403)
        );
      }

      req.resource = resource;
      next();
    } catch (error) {
      next(error);
    }
  };
};

// Check if user is the owner of the resource or has admin role
const isAdminOrOwner = (model, paramName = 'id') => {
  return async (req, res, next) => {
    try {
      const resource = await model.findById(req.params[paramName]);
      
      if (!resource) {
        return next(new ErrorResponse('Resource not found', 404));
      }

      // If user is admin, allow access
      if (req.user.role === 'admin') {
        req.resource = resource;
        return next();
      }

      // Check if user is the owner of the resource
      if (resource.user && resource.user.toString() !== req.user.id) {
        return next(
          new ErrorResponse('Not authorized to access this resource', 403)
        );
      }

      // Check for different owner field if user field doesn't exist
      if (!resource.user && resource.owner && resource.owner.toString() !== req.user.id) {
        return next(
          new ErrorResponse('Not authorized to access this resource', 403)
        );
      }

      req.resource = resource;
      next();
    } catch (error) {
      next(error);
    }
  };
};

// Check if user is the owner of the profile being accessed
const checkProfileOwnership = (req, res, next) => {
  if (req.user.id !== req.params.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse('Not authorized to access this profile', 403)
    );
  }
  next();
};

module.exports = {
  protect,
  authorize,
  checkOwnership,
  isAdminOrOwner,
  checkProfileOwnership
};