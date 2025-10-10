const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Vaccine = require('../models/Vaccine');
const Child = require('../models/Child');
const Pet = require('../models/Pet');

// @desc    Get all vaccines
// @route   GET /api/v1/vaccines
// @route   GET /api/v1/children/:childId/vaccines
// @route   GET /api/v1/pets/:petId/vaccines
// @access  Private
exports.getVaccines = asyncHandler(async (req, res, next) => {
  let query;
  
  // Check if childId or petId is provided
  if (req.params.childId) {
    query = { child: req.params.childId };
  } else if (req.params.petId) {
    query = { pet: req.params.petId };
  } else {
    // Get all vaccines for the logged-in user
    query = { user: req.user.id };
  }

  // Add user to query if not admin
  if (req.user.role !== 'admin') {
    query.user = req.user.id;
  }

  const vaccines = await Vaccine.find(query).sort('name');

  res.status(200).json({
    success: true,
    count: vaccines.length,
    data: vaccines
  });
});

// @desc    Get single vaccine
// @route   GET /api/v1/vaccines/:id
// @access  Private
exports.getVaccine = asyncHandler(async (req, res, next) => {
  const vaccine = await Vaccine.findById(req.params.id);

  if (!vaccine) {
    return next(
      new ErrorResponse(`Vaccine not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is vaccine owner
  if (vaccine.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to access this vaccine`, 401)
    );
  }

  res.status(200).json({
    success: true,
    data: vaccine
  });
});

// @desc    Create new vaccine
// @route   POST /api/v1/children/:childId/vaccines
// @route   POST /api/v1/pets/:petId/vaccines
// @access  Private
exports.createVaccine = asyncHandler(async (req, res, next) => {
  // Add user to req.body
  req.body.user = req.user.id;

  // Set child or pet reference
  if (req.params.childId) {
    req.body.child = req.params.childId;
    req.body.type = 'child';
    
    // Check if child exists and belongs to user
    const child = await Child.findOne({
      _id: req.params.childId,
      user: req.user.id
    });
    
    if (!child) {
      return next(
        new ErrorResponse(`No child with the id of ${req.params.childId}`, 404)
      );
    }
  } else if (req.params.petId) {
    req.body.pet = req.params.petId;
    req.body.type = 'pet';
    
    // Check if pet exists and belongs to user
    const pet = await Pet.findOne({
      _id: req.params.petId,
      user: req.user.id
    });
    
    if (!pet) {
      return next(
        new ErrorResponse(`No pet with the id of ${req.params.petId}`, 404)
      );
    }
  } else {
    return next(
      new ErrorResponse(`Please provide a childId or petId`, 400)
    );
  }

  // Create initial dose if not provided
  if (!req.body.doses || req.body.doses.length === 0) {
    req.body.doses = [{
      doseNumber: 1,
      scheduledDate: req.body.nextDoseDate || new Date(),
      status: 'scheduled'
    }];
  }

  const vaccine = await Vaccine.create(req.body);

  res.status(201).json({
    success: true,
    data: vaccine
  });
});

// @desc    Update vaccine
// @route   PUT /api/v1/vaccines/:id
// @access  Private
exports.updateVaccine = asyncHandler(async (req, res, next) => {
  let vaccine = await Vaccine.findById(req.params.id);

  if (!vaccine) {
    return next(
      new ErrorResponse(`Vaccine not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is vaccine owner
  if (vaccine.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this vaccine`, 401)
    );
  }

  // Update vaccine
  vaccine = await Vaccine.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({ success: true, data: vaccine });
});

// @desc    Delete vaccine
// @route   DELETE /api/v1/vaccines/:id
// @access  Private
exports.deleteVaccine = asyncHandler(async (req, res, next) => {
  const vaccine = await Vaccine.findById(req.params.id);

  if (!vaccine) {
    return next(
      new ErrorResponse(`Vaccine not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is vaccine owner
  if (vaccine.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to delete this vaccine`, 401)
    );
  }

  await vaccine.remove();

  res.status(200).json({ success: true, data: {} });
});

// @desc    Add vaccine dose
// @route   POST /api/v1/vaccines/:id/doses
// @access  Private
exports.addDose = asyncHandler(async (req, res, next) => {
  const { doseNumber, scheduledDate, administeredDate, location, notes } = req.body;

  let vaccine = await Vaccine.findById(req.params.id);

  if (!vaccine) {
    return next(
      new ErrorResponse(`Vaccine not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is vaccine owner
  if (vaccine.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this vaccine`, 401)
    );
  }

  // Calculate next dose number if not provided
  const nextDoseNumber = doseNumber || vaccine.doses.length + 1;

  // Add new dose
  vaccine.doses.push({
    doseNumber: nextDoseNumber,
    scheduledDate: scheduledDate || new Date(),
    administeredDate,
    location,
    notes,
    status: administeredDate ? 'administered' : 'scheduled'
  });

  await vaccine.save();

  res.status(200).json({
    success: true,
    data: vaccine.doses[vaccine.doses.length - 1]
  });
});

// @desc    Update vaccine dose
// @route   PUT /api/v1/vaccines/:vaccineId/doses/:doseId
// @access  Private
exports.updateDose = asyncHandler(async (req, res, next) => {
  const { administeredDate, status, location, notes } = req.body;

  let vaccine = await Vaccine.findById(req.params.vaccineId);

  if (!vaccine) {
    return next(
      new ErrorResponse(`Vaccine not found with id of ${req.params.vaccineId}`, 404)
    );
  }

  // Make sure user is vaccine owner
  if (vaccine.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this vaccine`, 401)
    );
  }

  // Find dose index
  const doseIndex = vaccine.doses.findIndex(
    dose => dose._id.toString() === req.params.doseId
  );

  if (doseIndex === -1) {
    return next(
      new ErrorResponse(`Dose not found with id of ${req.params.doseId}`, 404)
    );
  }

  // Update dose
  if (administeredDate !== undefined) {
    vaccine.doses[doseIndex].administeredDate = administeredDate;
    if (administeredDate) {
      vaccine.doses[doseIndex].status = 'administered';
    } else {
      vaccine.doses[doseIndex].status = 'scheduled';
    }
  }
  
  if (status !== undefined) vaccine.doses[doseIndex].status = status;
  if (location !== undefined) vaccine.doses[doseIndex].location = location;
  if (notes !== undefined) vaccine.doses[doseIndex].notes = notes;

  await vaccine.save();

  res.status(200).json({
    success: true,
    data: vaccine.doses[doseIndex]
  });
});

// @desc    Delete vaccine dose
// @route   DELETE /api/v1/vaccines/:vaccineId/doses/:doseId
// @access  Private
exports.deleteDose = asyncHandler(async (req, res, next) => {
  let vaccine = await Vaccine.findById(req.params.vaccineId);

  if (!vaccine) {
    return next(
      new ErrorResponse(`Vaccine not found with id of ${req.params.vaccineId}`, 404)
    );
  }

  // Make sure user is vaccine owner
  if (vaccine.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this vaccine`, 401)
    );
  }

  // Find dose index
  const doseIndex = vaccine.doses.findIndex(
    dose => dose._id.toString() === req.params.doseId
  );

  if (doseIndex === -1) {
    return next(
      new ErrorResponse(`Dose not found with id of ${req.params.doseId}`, 404)
    );
  }

  // Remove dose
  vaccine.doses.splice(doseIndex, 1);

  await vaccine.save();

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    Get upcoming vaccines
// @route   GET /api/v1/vaccines/upcoming
// @access  Private
exports.getUpcomingVaccines = asyncHandler(async (req, res, next) => {
  const today = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(today.getDate() + 30);

  const vaccines = await Vaccine.find({
    user: req.user.id,
    'doses.status': 'scheduled',
    'doses.scheduledDate': { $lte: thirtyDaysFromNow }
  }).sort('doses.scheduledDate');

  // Extract and flatten doses
  const upcomingDoses = [];
  vaccines.forEach(vaccine => {
    vaccine.doses.forEach(dose => {
      if (dose.status === 'scheduled' && dose.scheduledDate <= thirtyDaysFromNow) {
        upcomingDoses.push({
          vaccineId: vaccine._id,
          vaccineName: vaccine.name,
          type: vaccine.type,
          child: vaccine.child,
          pet: vaccine.pet,
          ...dose.toObject()
        });
      }
    });
  });

  // Sort by date
  upcomingDoses.sort((a, b) => a.scheduledDate - b.scheduledDate);

  res.status(200).json({
    success: true,
    count: upcomingDoses.length,
    data: upcomingDoses
  });
});
