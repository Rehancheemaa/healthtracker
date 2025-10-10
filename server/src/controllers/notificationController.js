const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Notification = require('../models/Notification');

// @desc    Get all notifications for logged in user
// @route   GET /api/v1/notifications
// @access  Private
exports.getNotifications = asyncHandler(async (req, res, next) => {
  const { read, type, limit = 20, page = 1 } = req.query;
  
  // Build query
  const query = { user: req.user.id };
  
  // Filter by read status
  if (read === 'true' || read === 'false') {
    query.status = read === 'true' ? 'read' : 'unread';
  }
  
  // Filter by type
  if (type) {
    query.type = type;
  }
  
  // Pagination
  const pageSize = parseInt(limit, 10);
  const skip = (parseInt(page, 10) - 1) * pageSize;
  
  const [notifications, total] = await Promise.all([
    Notification.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize),
    Notification.countDocuments(query)
  ]);
  
  res.status(200).json({
    success: true,
    count: notifications.length,
    total,
    pages: Math.ceil(total / pageSize),
    data: notifications
  });
});

// @desc    Get single notification
// @route   GET /api/v1/notifications/:id
// @access  Private
exports.getNotification = asyncHandler(async (req, res, next) => {
  const notification = await Notification.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!notification) {
    return next(
      new ErrorResponse(`Notification not found with id of ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: notification
  });
});

// @desc    Mark notification as read
// @route   PUT /api/v1/notifications/:id/read
// @access  Private
exports.markAsRead = asyncHandler(async (req, res, next) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { 
      status: 'read',
      readAt: Date.now()
    },
    { new: true, runValidators: true }
  );

  if (!notification) {
    return next(
      new ErrorResponse(`Notification not found with id of ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: notification
  });
});

// @desc    Mark all notifications as read
// @route   PUT /api/v1/notifications/read-all
// @access  Private
exports.markAllAsRead = asyncHandler(async (req, res, next) => {
  await Notification.updateMany(
    { user: req.user.id, status: 'unread' },
    { 
      status: 'read',
      readAt: Date.now()
    }
  );

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Delete notification
// @route   DELETE /api/v1/notifications/:id
// @access  Private
exports.deleteNotification = asyncHandler(async (req, res, next) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id
  });

  if (!notification) {
    return next(
      new ErrorResponse(`Notification not found with id of ${req.params.id}`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Delete all notifications
// @route   DELETE /api/v1/notifications
// @access  Private
exports.deleteAllNotifications = asyncHandler(async (req, res, next) => {
  await Notification.deleteMany({ user: req.user.id });

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Get unread notifications count
// @route   GET /api/v1/notifications/unread-count
// @access  Private
exports.getUnreadCount = asyncHandler(async (req, res, next) => {
  const count = await Notification.countDocuments({
    user: req.user.id,
    status: 'unread'
  });

  res.status(200).json({
    success: true,
    count
  });
});

// @desc    Create notification (internal use)
// @route   POST /api/v1/notifications
// @access  Private/System
exports.createNotification = asyncHandler(async (req, res, next) => {
  // This endpoint is typically called internally by the system
  // Only allow admins to manually create notifications
  if (req.user.role !== 'admin') {
    return next(
      new ErrorResponse('Not authorized to create notifications', 403)
    );
  }

  const notification = await Notification.create(req.body);

  // TODO: Emit real-time notification to the user
  
  res.status(201).json({
    success: true,
    data: notification
  });
});

// @desc    Process notification actions (e.g., button clicks)
// @route   POST /api/v1/notifications/:id/action
// @access  Private
exports.processAction = asyncHandler(async (req, res, next) => {
  const { actionId } = req.body;
  
  const notification = await Notification.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!notification) {
    return next(
      new ErrorResponse(`Notification not found with id of ${req.params.id}`, 404)
    );
  }

  // Find the action in the notification
  const action = notification.actions.find(a => a._id.toString() === actionId);
  
  if (!action) {
    return next(
      new ErrorResponse(`Action not found with id of ${actionId}`, 404)
    );
  }

  // Mark notification as read
  notification.status = 'read';
  notification.readAt = Date.now();
  await notification.save();

  // Handle different action types
  switch (action.method) {
    case 'GET':
      // For GET actions, return the URL for the client to navigate to
      return res.status(200).json({
        success: true,
        action: 'navigate',
        url: action.url
      });
      
    case 'POST':
      // For POST actions, you might want to perform an API call here
      // This is a simplified example - you'd typically call another service
      return res.status(200).json({
        success: true,
        action: 'api_call',
        url: action.url,
        method: 'POST'
      });
      
    default:
      // For other methods, return the action details for the client to handle
      return res.status(200).json({
        success: true,
        action: 'custom',
        ...action.toObject()
      });
  }
});
