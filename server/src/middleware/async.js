const asyncHandler = (fn) => (req, res, next) => {
  // Return a promise that resolves the request handler and catches any errors
  return Promise
    .resolve(fn(req, res, next))
    .catch(next);
};

module.exports = asyncHandler;
