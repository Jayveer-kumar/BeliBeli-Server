const mongoose = require("mongoose");
const { Schema } = mongoose;

const ProductImageSchema = new Schema({
  url: { type: String, required: true },
  alt: String,
  angle: {
    type: String,
    enum: ["front", "back", "left", "right", "top", "bottom", "detail", "lifestyle"],
    default: "front",
  },
  sortOrder: { type: Number, default: 0 },
  isPrimary: { type: Boolean, default: false },
});

const SpecificationGroupSchema = new Schema(
  {
    groupName: String,
    attributes: [
      {
        key: String,
        label: String,
        value: String,
        unit: String,
      },
    ],
  },
  { _id: false }
);

const VariantSchema = new Schema({
  sku: { type: String, required: true, unique: true },
  styleCode: String,

  color: {
    name: String,
    brandColorName: String,
    hexCode: String,
    swatchImage: String,
  },
  size: {
    value: String,
    label: String,
    sizeChartUrl: String,
  },

  additionalOptions: [
    {
      key: String,
      label: String,
      value: String,
    },
  ],

  pricing: {
    mrp: { type: Number, required: true },
    sellingPrice: { type: Number, required: true },
    discountPercent: Number,
    effectiveDate: Date,
    protectPromiseFee: Number,
  },

  inventory: {
    stock: { type: Number, default: 0 },
    reserved: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 5 },
    isAvailable: { type: Boolean, default: true },
    stockLabel: String,
  },

  images: [ProductImageSchema],

  shipping: {
    weight: Number,
    length: Number,
    width: Number,
    height: Number,
    isFreeDelivery: { type: Boolean, default: false },
  },

  description: String,
  highlights: [String],
  specificationGroups: [SpecificationGroupSchema],
  warranty: {
    summary: String,
    coveredItems: [String],
    notCoveredItems: [String],
    serviceType: {
      type: String,
      enum: ["onsite", "carry_in", "pickup_and_drop", "brand_service_center"],
    },
    durationMonths: Number,
  },

  isActive: { type: Boolean, default: true },
  isDefault: { type: Boolean, default: false },
});

const ProductSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    shortTitle: String,
    slug: { type: String, required: true, unique: true },
    pid: { type: String, unique: true },

    seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
    brand: { type: Schema.Types.ObjectId, ref: "Brand" },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    categoryPath: [{ type: Schema.Types.ObjectId, ref: "Category" }],

    variants: [VariantSchema],

    variantAxes: [
      {
        axis: {
          type: String,
          enum: ["color", "size", "storage", "ram", "processor", "other"],
        },
        label: String,
        displayType: {
          type: String,
          enum: ["swatch", "button", "dropdown"],
          default: "button",
        },
      },
    ],

    highlights: [String],
    description: String,
    specificationGroups: [SpecificationGroupSchema],

    warranty: {
      summary: String,
      coveredItems: [String],
      notCoveredItems: [String],
      serviceType: {
        type: String,
        enum: ["onsite", "carry_in", "pickup_and_drop", "brand_service_center"],
      },
      durationMonths: Number,
    },

    manufacturerInfo: {
      genericName: String,
      countryOfOrigin: String,
      manufacturerName: String,
      manufacturerAddress: String,
      importerName: String,
      importerAddress: String,
      packerName: String,
      packerAddress: String,
      netQuantity: String,
    },

    showcaseImages: [ProductImageSchema],

    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
      breakdown: {
        5: { type: Number, default: 0 },
        4: { type: Number, default: 0 },
        3: { type: Number, default: 0 },
        2: { type: Number, default: 0 },
        1: { type: Number, default: 0 },
      },
    },

    platformBadges: {
      isAssured: { type: Boolean, default: false },
      isCashOnDeliveryAvailable: { type: Boolean, default: true },
      isFastDeliveryAvailable: { type: Boolean, default: false },
      fulfillmentType: {
        type: String,
        enum: ["seller", "platform", "fulfilled_by_platform"],
        default: "seller",
      },
    },

    offerDetails: {
      bankOffers: [
        {
          bankName: String,
          offerType: String,
          description: String,
          maxDiscount: Number,
          minOrderValue: Number,
        },
      ],
      couponOffers: [
        {
          code: String,
          discountPercent: Number,
          maxDiscount: Number,
          expiresAt: Date,
        },
      ],
    },

    metaTitle: String,
    metaDescription: String,
    tags: [String],

    status: {
      type: String,
      enum: ["draft", "pending_review", "active", "rejected", "archived"],
      default: "draft",
    },
    rejectionReason: String,
    publishedAt: Date,
    isActive: { type: Boolean, default: true },

    analytics: {
      views: { type: Number, default: 0 },
      addedToCart: { type: Number, default: 0 },
      purchases: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

VariantSchema.pre("save", function () {
  if (this.pricing.mrp && this.pricing.sellingPrice) {
    this.pricing.discountPercent = Math.round(
      ((this.pricing.mrp - this.pricing.sellingPrice) / this.pricing.mrp) * 100
    );
  }
});

ProductSchema.methods.resolveVariantContent = function (variantId) {
  const variant = this.variants.id(variantId);
  if (!variant) return null;

  return {
    description: variant.description || this.description,
    highlights:
      variant.highlights && variant.highlights.length ? variant.highlights : this.highlights,
    specificationGroups:
      variant.specificationGroups && variant.specificationGroups.length
        ? variant.specificationGroups
        : this.specificationGroups,
    warranty: variant.warranty && variant.warranty.summary ? variant.warranty : this.warranty,
  };
};

ProductSchema.index({ seller: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ status: 1, isActive: 1 });
ProductSchema.index({ tags: 1 });
ProductSchema.index({ title: "text", tags: "text" });

module.exports = mongoose.model("Product", ProductSchema);