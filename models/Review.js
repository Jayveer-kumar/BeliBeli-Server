const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    order: { type: Schema.Types.ObjectId, ref: "Order" }, // verified purchase
    variantSku: String, // which variant was purchased

    rating: { type: Number, required: true, min: 1, max: 5 },
    title: String,
    body: String,
    images: [String],
    video: String,

    // Helpfulness votes
    upvotes: { type: Number, default: 0 },
    downvotes: { type: Number, default: 0 },
    helpfulVoters: [{ type: Schema.Types.ObjectId, ref: "User" }],

    isVerifiedPurchase: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    // Seller reply
    sellerReply: {
      text: String,
      repliedAt: Date,
    },
  },
  { timestamps: true }
);

ReviewSchema.index({ product: 1, user: 1 }, { unique: true });
ReviewSchema.index({ product: 1, status: 1 });

module.exports = mongoose.model("Review",ReviewSchema);