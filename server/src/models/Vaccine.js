const mongoose = require('mongoose');

const VaccineSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  // Reference to either Child or Pet
  child: {
    type: mongoose.Schema.ObjectId,
    ref: 'Child',
    required: function() {
      return !this.pet; // Either child or pet must be specified
    }
  },
  pet: {
    type: mongoose.Schema.ObjectId,
    ref: 'Pet',
    required: function() {
      return !this.child; // Either child or pet must be specified
    }
  },
  name: {
    type: String,
    required: [true, 'Please add a vaccine name'],
    trim: true
  },
  type: {
    type: String,
    enum: ['child', 'pet'],
    required: true
  },
  brand: String,
  lotNumber: String,
  doses: [{
    doseNumber: {
      type: Number,
      required: true
    },
    scheduledDate: {
      type: Date,
      required: true
    },
    administeredDate: Date,
    administeredBy: {
      type: String,
      trim: true
    },
    location: {
      type: String,
      trim: true
    },
    notes: String,
    status: {
      type: String,
      enum: ['scheduled', 'administered', 'missed', 'not_needed'],
      default: 'scheduled'
    },
    reaction: {
      type: String,
      trim: true
    },
    nextDoseDate: Date,
    reminderSent: {
      type: Boolean,
      default: false
    },
    reminderDate: Date
  }],
  isBooster: {
    type: Boolean,
    default: false
  },
  boosterInterval: {
    value: Number,
    unit: {
      type: String,
      enum: ['days', 'weeks', 'months', 'years'],
      default: 'months'
    }
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate next dose date based on last administered dose
VaccineSchema.methods.calculateNextDoseDate = function() {
  const lastDose = this.doses
    .filter(dose => dose.status === 'administered' && dose.nextDoseDate)
    .sort((a, b) => b.administeredDate - a.administeredDate)[0];

  return lastDose ? lastDose.nextDoseDate : null;
};

// Check if vaccine is complete
VaccineSchema.virtual('isComplete').get(function() {
  if (this.doses.length === 0) return false;
  
  const lastDose = this.doses[this.doses.length - 1];
  return lastDose.status === 'administered' && !lastDose.nextDoseDate;
});

// Get next due dose
VaccineSchema.virtual('nextDueDose').get(function() {
  const now = new Date();
  return this.doses.find(dose => 
    (dose.status === 'scheduled' || dose.status === 'missed') && 
    new Date(dose.scheduledDate) <= now
  );
});

// Get upcoming doses (within next 30 days)
VaccineSchema.virtual('upcomingDoses').get(function() {
  const now = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(now.getDate() + 30);
  
  return this.doses.filter(dose => {
    const doseDate = new Date(dose.scheduledDate);
    return dose.status === 'scheduled' && 
           doseDate >= now && 
           doseDate <= thirtyDaysFromNow;
  });
});

// Enable virtuals for JSON and Object
VaccineSchema.set('toJSON', { virtuals: true });
VaccineSchema.set('toObject', { virtuals: true });

// Create compound index for faster queries
VaccineSchema.index({ user: 1, child: 1 });
VaccineSchema.index({ user: 1, pet: 1 });
VaccineSchema.index({ 'doses.scheduledDate': 1 });
VaccineSchema.index({ 'doses.status': 1 });

module.exports = mongoose.model('Vaccine', VaccineSchema);
