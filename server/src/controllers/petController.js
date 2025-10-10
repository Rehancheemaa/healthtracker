const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Pet = require('../models/Pet');

// @desc    Get all pets for logged in user
// @route   GET /api/v1/pets
// @access  Private
exports.getPets = asyncHandler(async (req, res, next) => {
  const pets = await Pet.find({ user: req.user.id });
  
  res.status(200).json({
    success: true,
    count: pets.length,
    data: pets
  });
});

// @desc    Get single pet
// @route   GET /api/v1/pets/:id
// @access  Private
exports.getPet = asyncHandler(async (req, res, next) => {
  const pet = await Pet.findById(req.params.id);

  if (!pet) {
    return next(
      new ErrorResponse(`Pet not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is pet owner
  if (pet.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to access this pet`, 401)
    );
  }

  res.status(200).json({
    success: true,
    data: pet
  });
});

// @desc    Create new pet
// @route   POST /api/v1/pets
// @access  Private
exports.createPet = asyncHandler(async (req, res, next) => {
  // Add user to req.body
  req.body.user = req.user.id;

  const pet = await Pet.create(req.body);

  res.status(201).json({
    success: true,
    data: pet
  });
});

// @desc    Update pet
// @route   PUT /api/v1/pets/:id
// @access  Private
exports.updatePet = asyncHandler(async (req, res, next) => {
  let pet = await Pet.findById(req.params.id);

  if (!pet) {
    return next(
      new ErrorResponse(`Pet not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is pet owner
  if (pet.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this pet`, 401)
    );
  }

  pet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({ success: true, data: pet });
});

// @desc    Delete pet
// @route   DELETE /api/v1/pets/:id
// @access  Private
exports.deletePet = asyncHandler(async (req, res, next) => {
  const pet = await Pet.findById(req.params.id);

  if (!pet) {
    return next(
      new ErrorResponse(`Pet not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is pet owner
  if (pet.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to delete this pet`, 401)
    );
  }

  await pet.remove();

  res.status(200).json({ success: true, data: {} });
});

// @desc    Add pet medical record
// @route   POST /api/v1/pets/:id/records
// @access  Private
exports.addMedicalRecord = asyncHandler(async (req, res, next) => {
  const { condition, diagnosisDate, treatment, notes } = req.body;

  const pet = await Pet.findById(req.params.id);

  if (!pet) {
    return next(
      new ErrorResponse(`Pet not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is pet owner
  if (pet.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this pet`, 401)
    );
  }

  pet.medicalConditions.push({
    name: condition,
    diagnosisDate: diagnosisDate || Date.now(),
    treatment,
    notes,
    status: 'active'
  });

  await pet.save();

  res.status(200).json({
    success: true,
    data: pet.medicalConditions[pet.medicalConditions.length - 1]
  });
});

// @desc    Update pet weight
// @route   PUT /api/v1/pets/:id/weight
// @access  Private
exports.updateWeight = asyncHandler(async (req, res, next) => {
  const { value, unit, date } = req.body;

  const pet = await Pet.findById(req.params.id);

  if (!pet) {
    return next(
      new ErrorResponse(`Pet not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is pet owner
  if (pet.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this pet`, 401)
    );
  }

  pet.weight = {
    value,
    unit: unit || 'kg',
    lastUpdated: date || Date.now()
  };

  await pet.save();

  res.status(200).json({
    success: true,
    data: pet.weight
  });
});

// @desc    Add pet medication
// @route   POST /api/v1/pets/:id/medications
// @access  Private
exports.addMedication = asyncHandler(async (req, res, next) => {
  const { name, dosage, frequency, startDate, endDate, prescribedBy, notes } = req.body;

  const pet = await Pet.findById(req.params.id);

  if (!pet) {
    return next(
      new ErrorResponse(`Pet not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is pet owner
  if (pet.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this pet`, 401)
    );
  }

  pet.medications.push({
    name,
    dosage,
    frequency,
    startDate: startDate || Date.now(),
    endDate,
    prescribedBy,
    notes
  });

  await pet.save();

  res.status(200).json({
    success: true,
    data: pet.medications[pet.medications.length - 1]
  });
});
