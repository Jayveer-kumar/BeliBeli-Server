const { body, param, validationResult } = require("express-validator");
const { AppError } = require("./errorMiddleware");

// ─── Validation Result Checker ────────────────────────────────────────────────
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => `${e.path}: ${e.msg}`).join(" | ");
    return next(new AppError(`Validation Error — ${messages}`, 422));
  }
  next();
};

// ─── Create Order Validation Rules ───────────────────────────────────────────
const validateCreateOrder = [
  // Items array
  body("items")
    .isArray({ min: 1 })
    .withMessage("Order mein kam se kam 1 item hona chahiye"),

  body("items.*.product")
    .notEmpty()
    .withMessage("Har item ka product ID required hai")
    .isMongoId()
    .withMessage("Valid product ID chahiye"),

  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity positive integer honi chahiye"),

  body("items.*.price")
    .isFloat({ min: 0 })
    .withMessage("Price valid positive number hona chahiye"),

  // Shipping Address
  body("shippingAddress.fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name required hai")
    .isLength({ min: 3 })
    .withMessage("Full name min 3 characters ka hona chahiye"),

  body("shippingAddress.phone")
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Valid 10-digit Indian mobile number chahiye"),

  body("shippingAddress.addressLine1")
    .trim()
    .notEmpty()
    .withMessage("Address line 1 required hai"),

  body("shippingAddress.city")
    .trim()
    .notEmpty()
    .withMessage("City required hai"),

  body("shippingAddress.state")
    .trim()
    .notEmpty()
    .withMessage("State required hai"),

  body("shippingAddress.pincode")
    .matches(/^\d{6}$/)
    .withMessage("Valid 6-digit pincode chahiye"),

  // Payment Info
  body("paymentInfo.method")
    .isIn(["COD", "UPI", "CARD", "NETBANKING", "WALLET"])
    .withMessage("Valid payment method chahiye: COD, UPI, CARD, NETBANKING, WALLET"),

  // Prices
  body("itemsPrice")
    .isFloat({ min: 0 })
    .withMessage("itemsPrice valid number hona chahiye"),

  body("totalPrice")
    .isFloat({ min: 0 })
    .withMessage("totalPrice valid number hona chahiye"),

  validate,
];

// ─── Cancel Order Validation ──────────────────────────────────────────────────
const validateCancelOrder = [
  param("id")
    .isMongoId()
    .withMessage("Valid Order ID chahiye"),

  body("reason")
    .optional()
    .isLength({ max: 300 })
    .withMessage("Cancellation reason 300 characters se zyada nahi ho sakta"),

  validate,
];

// ─── Update Order Status Validation (Admin) ───────────────────────────────────
const validateUpdateStatus = [
  param("id")
    .isMongoId()
    .withMessage("Valid Order ID chahiye"),

  body("orderStatus")
    .isIn(["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "RETURNED"])
    .withMessage("Valid order status chahiye"),

  validate,
];

module.exports = {
  validateCreateOrder,
  validateCancelOrder,
  validateUpdateStatus,
};