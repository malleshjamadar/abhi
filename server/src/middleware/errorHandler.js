export const notFound = (req, res, next) => {
  if (!res.headersSent) {
    res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
    return;
  }
  next();
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = res.statusCode >= 400 ? res.statusCode : 500;
  res.status(statusCode).json({
    message: err.message || "Internal server error"
  });
};
