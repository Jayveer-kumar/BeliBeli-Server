const logger = require("../utils/logger");

// ─── Custom Error Class ──────────────────────────────────────────
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// ─── 404 Not Found ───────────────────────────────────────────────
const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

// ─── Global Error Handler ────────────────────────────────────────
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;

  // Log error
  if (error.statusCode >= 500) {
    logger.error(`${error.statusCode} - ${error.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
  }

  // ── Mongoose: Bad ObjectId ────────────────────────────────────
  if (err.name === "CastError") {
    error.message = `Resource not found with id: ${err.value}`;
    error.statusCode = 404;
  }

  // ── Mongoose: Duplicate Key ───────────────────────────────────
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    error.message = `${field} '${value}' is already registered. Please use a different value.`;
    error.statusCode = 400;
  }

  // ── Mongoose: Validation Error ────────────────────────────────
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    error.message = messages.join(". ");
    error.statusCode = 400;
  }

  // ── JWT: Invalid Token ────────────────────────────────────────
  if (err.name === "JsonWebTokenError") {
    error.message = "Invalid token. Please log in again.";
    error.statusCode = 401;
  }

  // ── JWT: Expired Token ────────────────────────────────────────
  if (err.name === "TokenExpiredError") {
    error.message = "Your session has expired. Please log in again.";
    error.statusCode = 401;
  }

  // ── Multer: File too large ────────────────────────────────────
  if (err.code === "LIMIT_FILE_SIZE") {
    error.message = "File size too large. Maximum allowed size is 5MB.";
    error.statusCode = 400;
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    error.message = "Unexpected file field. Check your upload configuration.";
    error.statusCode = 400;
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = { errorHandler, notFound, AppError };