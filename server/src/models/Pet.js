const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Please specify pet type (dog, cat, etc.)'],
    trim: true
  },
  breed: {
    type: String,
    trim: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'unknown'],
    required: true
  },
  dateOfBirth: {
    type: Date
  },
  color: String,
  weight: {
    value: Number,
    unit: {
      type: String,
      enum: ['kg', 'lb'],
      default: 'kg'
    },
    lastUpdated: Date
  },
  microchipNumber: {
    type: String,
    trim: true
  },
  spayedNeutered: {
    type: Boolean,
    default: false
  },
  spayNeuterDate: Date,
  insurance: {
    provider: String,
    policyNumber: String,
    expiryDate: Date
  },
  veterinarian: {
    name: String,
    clinic: String,
    phone: String,
    address: String
  },
  diet: {
    foodBrand: String,
    feedingSchedule: String,
    specialInstructions: String
  },
  allergies: [{
    name: String,
    severity: {
      type: String,
      enum: ['mild', 'moderate', 'severe']
    },
    notes: String
  }],
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    startDate: Date,
    endDate: Date,
    prescribedBy: String,
    notes: String
  }],
  medicalConditions: [{
    name: String,
    diagnosisDate: Date,
    status: {
      type: String,
      enum: ['active', 'resolved', 'chronic']
    },
    treatment: String,
    notes: String
  }],
  notes: String,
  photo: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate age virtual
PetSchema.virtual('age').get(function() {
  if (!this.dateOfBirth) return null;
  
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
});

// Calculate age in months for young pets
PetSchema.virtual('ageInMonths').get(function() {
  if (!this.dateOfBirth) return null;
  
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  const yearDiff = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  return (yearDiff * 12) + monthDiff;
});

// Enable virtuals for JSON and Object
PetSchema.set('toJSON', { virtuals: true });
PetSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Pet', PetSchema);
