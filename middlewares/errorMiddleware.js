// ─── Custom App Error Class ───────────────────────────────────────────────────
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";
    this.isOperational = true; // Expected errors (not bugs)
    Error.captureStackTrace(this, this.constructor);
  }
}

// ─── Handle Mongoose CastError (Invalid ObjectId) ────────────────────────────
const handleCastError = (err) => {
  const message = `Invalid ${err.path}: "${err.value}" — Invalid ObjectId format `;
  return new AppError(message, 400);
};

// ─── Handle Mongoose Duplicate Key Error ──────────────────────────────────────
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const message = `"${value}" already exists for field "${field}". Please use a different value.`;
  return new AppError(message, 409);
};

// ─── Handle Mongoose Validation Error ────────────────────────────────────────
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((e) => e.message);
  const message = `Validation failed: ${errors.join(" | ")}`;
  return new AppError(message, 422);
};

// ─── Handle JWT Errors ────────────────────────────────────────────────────────
const handleJWTError = () =>
  new AppError("Invalid token. Please login again.", 401);

const handleJWTExpiredError = () =>
  new AppError("Your session has expired. Please login again.", 401);

// ─── Development Error Response (Detailed) ───────────────────────────────────
const sendDevError = (err, res) => {
  res.status(err.statusCode || 500).json({
    success: false,
    status: err.status,
    message: err.message,
    stack: err.stack,
    error: err,
  });
};

// ─── Production Error Response (Safe) ────────────────────────────────────────
const sendProdError = (err, res) => {
  if (err.isOperational) {
    // Trusted, known errors — inform to client
    return res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
    });
  }

  // Unknown/programming errors — dont't show much details
  console.error(" UNEXPECTED ERROR:", err);
  return res.status(500).json({
    success: false,
    status: "error",
    message: "Something went wrong. Please try again later.",
  });
};

// ─── Global Error Handling Middleware ─────────────────────────────────────────
const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "development") {
    return sendDevError(err, res);
  }

  // Production: convert known Mongoose/JWT errors to AppError
  let error = Object.assign(Object.create(Object.getPrototypeOf(err)), err);
  error.message = err.message;

  if (error.name === "CastError") error = handleCastError(error);
  if (error.code === 11000) error = handleDuplicateKeyError(error);
  if (error.name === "ValidationError") error = handleValidationError(error);
  if (error.name === "JsonWebTokenError") error = handleJWTError();
  if (error.name === "TokenExpiredError") error = handleJWTExpiredError();

  sendProdError(error, res);
};

// ─── 404 Not Found Handler ────────────────────────────────────────────────────
const notFound = (req, res, next) => {
  next(new AppError(`Route "${req.originalUrl}" not found on this server`, 404));
};

// ─── Async Error Wrapper (try-catch replace) ──────────────────────────────────
const catchAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  AppError,
  globalErrorHandler,
  notFound,
  catchAsync,
};