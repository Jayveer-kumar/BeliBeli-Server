const CartSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        variantSku: String,
        quantity: { type: Number, default: 1, min: 1 },
        addedAt: { type: Date, default: Date.now },
        // Snapshot for price display
        snapshot: {
          title: String,
          image: String,
          color: String,
          size: String,
          sellingPrice: Number,
          mrp: Number,
        },
      },
    ],
    couponCode: String,
    savedForLater: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product" },
        variantSku: String,
      },
    ],
    // expiresAt: {
    //   type: Date,
    //   default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    // },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart",CartSchema);