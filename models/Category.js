// const mongoose = require("mongoose");
// const { Schema } = mongoose;

// const CategorySchema = new Schema(
//   {
//     name: { type: String, required: true, trim: true }, // "Men's Clothing"
//     slug: { type: String, required: true, unique: true }, // "mens-clothing"
//     icon: String, // small icon/image url shown in category nav
//     parent: { type: Schema.Types.ObjectId, ref: "Category", default: null },
//     sortOrder: { type: Number, default: 0 },
//     isActive: { type: Boolean, default: true },
//   },
//   { timestamps: true }
// );

// CategorySchema.index({ parent: 1 });

// module.exports = mongoose.model("Category", CategorySchema);

const mongoose = require("mongoose");
const { Schema } = mongoose;

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true }, // "Men's Clothing"
    slug: { type: String, required: true, unique: true }, // "mens-clothing"
    icon: String, // small icon/image url shown in category nav
    parent: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    sortOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },

    // Drives which variant axes / spec fields the AddProduct form shows.
    // Matches the keys in the frontend's CATEGORY_CONFIG exactly.
    formType: {
      type: String,
      enum: ["clothing", "footwear", "laptop", "headphone", "watch", "accessory", "other"],
      required: true,
    },
  },
  { timestamps: true }
);

CategorySchema.index({ parent: 1 });

module.exports = mongoose.model("Category", CategorySchema);