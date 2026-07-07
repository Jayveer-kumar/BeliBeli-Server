const mongoose = require("mongoose");
const NotificationSchema = new mongoose.Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: [
        "order_placed",
        "order_shipped",
        "order_delivered",
        "order_cancelled",
        "refund_initiated",
        "refund_completed",
        "price_drop",
        "back_in_stock",
        "offer",
        "review_approved",
      ],
    },
    title: String,
    message: String,
    data: Schema.Types.Mixed, // { orderId, productId, etc. }
    isRead: { type: Boolean, default: false },
    readAt: Date,
  },
  { timestamps: true }
);

NotificationSchema.index({ user: 1, isRead: 1 });

module.exports = mongoose.model("Notification",NotificationSchema);