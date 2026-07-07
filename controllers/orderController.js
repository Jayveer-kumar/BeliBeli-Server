const Order = require("../models/Order");
const { AppError, catchAsync } = require("../middlewares/errorMiddleware");

// ─── POST /api/orders — Create New Order ──────────────────────────────────────
const createOrder = catchAsync(async (req, res, next) => {
  const {
    items,
    shippingAddress,
    paymentInfo,
    itemsPrice,
    shippingPrice = 0,
    taxPrice = 0,
    totalPrice,
  } = req.body;

  // we can get user from req.body object
  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    paymentInfo,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  });

  res.status(201).json({
    success: true,
    message: "Order successfully placed!",
    data: { order },
  });
});

// ─── GET /api/orders/my — Only for Logged-in User  ───────────────────────────
const getMyOrders = catchAsync(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const orders = await Order.getUserOrders(req.user._id, page, limit);
  const total = await Order.countDocuments({ user: req.user._id, isDeleted: false });

  res.status(200).json({
    success: true,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    data: { orders },
  });
});

// ─── GET /api/orders/:id — Single Order Details ───────────────────────────────
const getOrderById = catchAsync(async (req, res, next) => {
  const order = await Order.findOne({
    _id: req.params.id,
    isDeleted: false,
  })
    .populate("user", "name email phone")
    .populate("items.product", "name images");

  if (!order) {
    return next(new AppError("Order not found", 404));
  }

  // User can see there own order but Admin can see all the orders
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    return next(new AppError("You are not authorized to view this order", 403));
  }

  res.status(200).json({
    success: true,
    data: { order },
  });
});

// ─── PUT /api/orders/:id/cancel — Cancel Order ───────────────────────────────
const cancelOrder = catchAsync(async (req, res, next) => {
  const order = await Order.findOne({
    _id: req.params.id,
    isDeleted: false,
  });

  if (!order) {
    return next(new AppError("Order not found", 404));
  }

  // user can only cancel there own order not another user
  if (order.user.toString() !== req.user._id.toString()) {
    return next(new AppError("You can only cancel your own orders", 403));
  }

  const { reason } = req.body;

  // use Instance method   ( inside validation )
  await order.cancelOrder(reason);

  res.status(200).json({
    success: true,
    message: "Order cancelled successfully",
    data: { order },
  });
});

// ─── [ADMIN] GET /api/admin/orders — All Orders ───────────────────────────────
const getAllOrders = catchAsync(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const filter = { isDeleted: false };
  if (req.query.status) filter.orderStatus = req.query.status;

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("user", "name email"),
    Order.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    data: { orders },
  });
});

// ─── [ADMIN] PUT /api/admin/orders/:id/status — Update Order Status ───────────
const updateOrderStatus = catchAsync(async (req, res, next) => {
  const order = await Order.findOne({ _id: req.params.id, isDeleted: false });

  if (!order) {
    return next(new AppError("Order not found", 404));
  }

  const { orderStatus, trackingNumber } = req.body;

  // Status transition validation
  const invalidTransitions = {
    DELIVERED: ["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED"],
    CANCELLED: [],
    RETURNED: ["PLACED", "CONFIRMED", "PROCESSING", "SHIPPED"],
  };

  if (invalidTransitions[order.orderStatus]?.includes(orderStatus)) {
    return next(
      new AppError(
        `Cannot change status from "${order.orderStatus}" to "${orderStatus}"`,
        400
      )
    );
  }

  order.orderStatus = orderStatus;
  if (trackingNumber) order.trackingNumber = trackingNumber;
  if (orderStatus === "DELIVERED") order.deliveredAt = new Date();
  if (orderStatus === "CANCELLED") order.cancelledAt = new Date();

  await order.save();

  res.status(200).json({
    success: true,
    message: `Order status updated to "${orderStatus}"`,
    data: { order },
  });
});

// ─── [ADMIN] DELETE /api/admin/orders/:id — Soft Delete ──────────────────────
const deleteOrder = catchAsync(async (req, res, next) => {
  const order = await Order.findOne({ _id: req.params.id, isDeleted: false });

  if (!order) {
    return next(new AppError("Order not found", 404));
  }

  order.isDeleted = true;
  await order.save();

  res.status(200).json({
    success: true,
    message: "Order deleted successfully",
  });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
};