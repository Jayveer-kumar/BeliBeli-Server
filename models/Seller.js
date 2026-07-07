const mongoose = require("mongoose");

const BankDetailsSchema = new mongoose.Schema({
  accountHolderName: { type: String, required: true },
  accountNumber: { type: String, required: true },
  ifscCode: { type: String, required: true },
  bankName: String,
  branchName: String,
});

const SellerSchema = new mongoose.Schema(
  {
    // Login credentials (separate from buyer account)
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true, select: false },

    // Business info
    businessName: { type: String, required: true },
    displayName: { type: String, required: true }, // shown to customers
    brandLogo: String,
    brandBanner: String,
    storeSlug: { type: String, unique: true }, // e.g. "snitch" for flipkart.com/store/snitch

    // KYC / Legal
    gstin: { type: String, unique: true, sparse: true },
    pan: { type: String, unique: true, sparse: true },
    businessType: {
      type: String,
      enum: [
        "individual",
        "sole_proprietorship",
        "partnership",
        "pvt_ltd",
        "ltd",
        "llp",
      ],
    },

    // Address
    registeredAddress: {
      addressLine1: String,
      addressLine2: String,
      city: String,
      state: String,
      pincode: String,
      country: { type: String, default: "India" },
    },
    warehouseAddresses: [
      {
        label: String,
        addressLine1: String,
        city: String,
        state: String,
        pincode: String,
      },
    ],

    bankDetails: BankDetailsSchema,

    // Seller performance (like Flipkart's seller rating)
    rating: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    yearsWithPlatform: { type: Number, default: 0 },

    // Seller tier
    tier: {
      type: String,
      enum: ["standard", "preferred", "assured", "brand"],
      default: "standard",
    },

    // Policies
    returnPolicy: {
      daysAllowed: { type: Number, default: 7 }, // 7, 10, 30
      type: {
        type: String,
        enum: ["no_return", "replacement_only", "return_refund"],
        default: "return_refund",
      },
    },

    // Account status
    isKycVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isSuspended: { type: Boolean, default: false },
    suspensionReason: String,

    // Financials
    payoutCycle: {
      type: String,
      enum: ["weekly", "bi_weekly", "monthly"],
      default: "weekly",
    },
    currentBalance: { type: Number, default: 0 }, // pending payout
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

module.exports = mongoose.model("Seller",SellerSchema);