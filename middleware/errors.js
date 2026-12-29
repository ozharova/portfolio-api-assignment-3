function notFound(req, res) {
  return res.status(404).json({
    error: "Route not found"
  });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.code === "23505") {
    return res.status(409).json({
      error: "Email already exists"
    });
  }

  const status = err.status || 500;

  return res.status(status).json({
    error: status >= 500
      ? "Internal server error"
      : "Invalid request"
  });
}

module.exports = {
  notFound,
  errorHandler
};