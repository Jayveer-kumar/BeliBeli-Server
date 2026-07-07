const jwt = require("jsonwebtoken");
const { AppError, catchAsync } = require("./errorMiddleware");
const User = require("../models/User"); // User model (aapka existing model)
// const { body, param, validationResult } = require("express-validator");
const Joi = require("joi");

// ─── Protect Routes — JWT Verify ─────────────────────────────────────────────
const protect = catchAsync(async (req, res, next) => {
  // 1. Token nikalo (Header ya Cookie se)
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return next(new AppError("You are not logged in. Please login to access this route.", 401));
  }

  // 2. Token verify karo
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  // Note: jwt.verify throws error itself if invalid/expired — globalErrorHandler handle karega

  // 3. User DB mein exists karta hai?
  const currentUser = await User.findById(decoded.id).select("-password");
  if (!currentUser) {
    return next(new AppError("The user belonging to this token no longer exists.", 401));
  }

  // 4. Password change hua tha token issue ke baad?
  if (currentUser.changedPasswordAfter && currentUser.changedPasswordAfter(decoded.iat)) {
    return next(new AppError("Password recently changed. Please login again.", 401));
  }

  // 5. User ko request object pe attach karo
  req.user = currentUser;
  next();
});

// ─── Role-Based Authorization ─────────────────────────────────────────────────
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. Role "${req.user.role}" is not authorized for this action.`,
          403
        )
      );
    }
    next();
  };
};


const validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Please enter a valid email.",
      "any.required": "Email is required.",
    }),
    password: Joi.string().required().messages({
      "any.required": "Password is required.",
    }),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  next();
};

const validateSignup = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().required().trim().messages({
      "any.required": "Name is required.",
    }),
    email: Joi.string().email().required().lowercase().trim().messages({
      "string.email": "Please provide a valid email address.",
      "any.required": "Email is required.",
    }),
    password: Joi.string().min(8).required().messages({
      "string.min": "Password must be at least 8 characters long.",
      "any.required": "Password is required.",
    }),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  next();
};


module.exports = { protect, authorize , validateLogin , validateSignup };