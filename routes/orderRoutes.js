const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

const { protect, authorize } = require("../middlewares/authMiddleware");

const {
  validateCreateOrder,
  validateCancelOrder,
  validateUpdateStatus,
} = require("../middlewares/validationMiddleware");

// ─── User Routes (Login Required) ────────────────────────────────────────────
router.use(protect); // Sab routes ke liye auth required

router.post("/", validateCreateOrder, createOrder);           // New order banao
router.get("/my", getMyOrders);                               // Apne orders dekho
router.get("/:id", getOrderById);                             // Single order
router.put("/:id/cancel", validateCancelOrder, cancelOrder);  // Order cancel karo

// ─── Admin Only Routes ────────────────────────────────────────────────────────
router.use(authorize("admin")); // Yahan se sirf admin access

router.get("/", getAllOrders);                                              // Sab orders
router.put("/:id/status", validateUpdateStatus, updateOrderStatus);        // Status update
router.delete("/:id", deleteOrder);                                        // Soft delete

module.exports = router;