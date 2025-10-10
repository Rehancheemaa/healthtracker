const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Child = require('../models/Child');

// @desc    Get all children for logged in user
// @route   GET /api/v1/children
// @access  Private
exports.getChildren = asyncHandler(async (req, res, next) => {
  const children = await Child.find({ user: req.user.id });
  
  res.status(200).json({
    success: true,
    count: children.length,
    data: children
  });
});

// @desc    Get single child
// @route   GET /api/v1/children/:id
// @access  Private
exports.getChild = asyncHandler(async (req, res, next) => {
  const child = await Child.findById(req.params.id);

  if (!child) {
    return next(
      new ErrorResponse(`Child not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is child owner
  if (child.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to access this child`, 401)
    );
  }

  res.status(200).json({
    success: true,
    data: child
  });
});

// @desc    Create new child
// @route   POST /api/v1/children
// @access  Private
exports.createChild = asyncHandler(async (req, res, next) => {
  // Add user to req.body
  req.body.user = req.user.id;

  const child = await Child.create(req.body);

  res.status(201).json({
    success: true,
    data: child
  });
});

// @desc    Update child
// @route   PUT /api/v1/children/:id
// @access  Private
exports.updateChild = asyncHandler(async (req, res, next) => {
  let child = await Child.findById(req.params.id);

  if (!child) {
    return next(
      new ErrorResponse(`Child not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is child owner
  if (child.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this child`, 401)
    );
  }

  child = await Child.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({ success: true, data: child });
});

// @desc    Delete child
// @route   DELETE /api/v1/children/:id
// @access  Private
exports.deleteChild = asyncHandler(async (req, res, next) => {
  const child = await Child.findById(req.params.id);

  if (!child) {
    return next(
      new ErrorResponse(`Child not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is child owner
  if (child.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to delete this child`, 401)
    );
  }

  await child.remove();

  res.status(200).json({ success: true, data: {} });
});

// @desc    Add child medical record
// @route   POST /api/v1/children/:id/records
// @access  Private
exports.addMedicalRecord = asyncHandler(async (req, res, next) => {
  const { condition, diagnosisDate, notes } = req.body;

  const child = await Child.findById(req.params.id);

  if (!child) {
    return next(
      new ErrorResponse(`Child not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is child owner
  if (child.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this child`, 401)
    );
  }

  child.medicalConditions.push({
    name: condition,
    diagnosisDate: diagnosisDate || Date.now(),
    notes
  });

  await child.save();

  res.status(200).json({
    success: true,
    data: child.medicalConditions[child.medicalConditions.length - 1]
  });
});

// @desc    Update child growth record
// @route   PUT /api/v1/children/:id/growth
// @access  Private
exports.updateGrowthRecord = asyncHandler(async (req, res, next) => {
  const { height, weight, date } = req.body;
  const updateData = { lastUpdated: date || Date.now() };

  if (height) {
    updateData.height = {
      value: height.value,
      unit: height.unit || 'cm',
      lastUpdated: date || Date.now()
    };
  }

  if (weight) {
    updateData.weight = {
      value: weight.value,
      unit: weight.unit || 'kg',
      lastUpdated: date || Date.now()
    };
  }

  const child = await Child.findByIdAndUpdate(
    req.params.id,
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!child) {
    return next(
      new ErrorResponse(`Child not found with id of ${req.params.id}`, 404)
    );
  }

  // Make sure user is child owner
  if (child.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse(`Not authorized to update this child`, 401)
    );
  }

  res.status(200).json({
    success: true,
    data: {
      height: child.height,
      weight: child.weight
    }
  });
});
