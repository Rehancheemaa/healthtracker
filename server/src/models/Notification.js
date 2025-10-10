const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  // Reference to the related entity (Child, Pet, Vaccine, etc.)
  relatedTo: {
    model: {
      type: String,
      enum: ['Child', 'Pet', 'Vaccine', 'Appointment', 'System'],
      required: true
    },
    id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    }
  },
  type: {
    type: String,
    enum: [
      'vaccine_due',
      'vaccine_overdue',
      'appointment_reminder',
      'health_checkup',
      'medication_reminder',
      'growth_tracking',
      'system_alert',
      'account_update',
      'other'
    ],
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please add a notification title'],
    trim: true
  },
  message: {
    type: String,
    required: [true, 'Please add a notification message']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  // For scheduled notifications
  scheduledFor: {
    type: Date,
    required: function() {
      return this.status === 'scheduled';
    }
  },
  status: {
    type: String,
    enum: ['unread', 'read', 'dismissed', 'scheduled', 'sent', 'failed'],
    default: 'unread'
  },
  // For tracking delivery
  delivery: {
    email: {
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      error: String
    },
    push: {
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      error: String
    },
    sms: {
      sent: {
        type: Boolean,
        default: false
      },
      sentAt: Date,
      error: String
    }
  },
  // For action buttons or links
  actions: [{
    text: String,
    url: String,
    method: String, // 'GET', 'POST', etc.
    style: {
      type: String,
      enum: ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark']
    }
  }],
  // Additional data that might be needed for rendering the notification
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  readAt: Date,
  dismissedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for faster queries
NotificationSchema.index({ user: 1, status: 1 });
NotificationSchema.index({ 'relatedTo.model': 1, 'relatedTo.id': 1 });
NotificationSchema.index({ type: 1 });
NotificationSchema.index({ scheduledFor: 1 });
NotificationSchema.index({ status: 1 });

// Pre-save hook to update timestamps
NotificationSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  
  // Update readAt timestamp when status changes to 'read'
  if (this.isModified('status') && this.status === 'read' && !this.readAt) {
    this.readAt = new Date();
  }
  
  // Update dismissedAt timestamp when status changes to 'dismissed'
  if (this.isModified('status') && this.status === 'dismissed' && !this.dismissedAt) {
    this.dismissedAt = new Date();
  }
  
  next();
});

// Method to mark notification as read
NotificationSchema.methods.markAsRead = function() {
  this.status = 'read';
  this.readAt = new Date();
  return this.save();
};

// Method to dismiss notification
NotificationSchema.methods.dismiss = function() {
  this.status = 'dismissed';
  this.dismissedAt = new Date();
  return this.save();
};

// Static method to create a notification
NotificationSchema.statics.createNotification = async function(notificationData) {
  try {
    const notification = new this(notificationData);
    await notification.save();
    return notification;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

// Static method to get unread notifications count for a user
NotificationSchema.statics.getUnreadCount = async function(userId) {
  return this.countDocuments({
    user: userId,
    status: 'unread'
  });
};

// Static method to mark all notifications as read for a user
NotificationSchema.statics.markAllAsRead = async function(userId) {
  return this.updateMany(
    { user: userId, status: 'unread' },
    { 
      $set: { 
        status: 'read',
        readAt: new Date()
      } 
    }
  );
};

module.exports = mongoose.model('Notification', NotificationSchema);
