const mongoose = require("mongoose");

const PayoutSchema = new mongoose.Schema(
  {
    seller: {
      type: Schema.Types.ObjectId,
      ref: "Seller",
      required: true,
    },
    period: {
      from: Date,
      to: Date,
    },
    orders: [
      {
        order: { type: Schema.Types.ObjectId, ref: "Order" },
        itemRevenue: Number,
        platformCommission: Number, // platform's cut
        tds: Number, // tax deducted at source
        netAmount: Number,
      },
    ],
    summary: {
      grossRevenue: Number,
      totalCommission: Number,
      totalTds: Number,
      totalReturns: Number,
      netPayout: Number,
    },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    bankTransactionId: String,
    paidAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payout",PayoutSchema);