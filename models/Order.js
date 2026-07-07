const mongoose = require("mongoose");

const { Schema } = mongoose;

const OrderItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
  variantSku: { type: String, required: true },

  // Snapshot at time of purchase (prices can change later)
  snapshot: {
    title: String,
    image: String,
    color: String,
    size: String,
    mrp: { type : Number ,  min : 0 },
    sellingPrice: { type : Number, required : true, min : 0 },
    discountPercent: { type : Number , default : 0},
  },
  quantity: { type: Number, required: true, min: 1 },
  finalPrice: { type: Number, required: true }, // after all discounts
  gst: {
    rate: Number, // 5, 12, 18, 28
    amount: { type : Number , default : 0 }, 
  },
  // Per-item fulfillment status (multi-seller orders each item tracked separately)
  itemStatus: {
    type: String,
    enum: [
      "pending",
      "confirmed",
      "packed",
      "shipped",
      "out_for_delivery",
      "delivered",
      "return_requested",
      "return_picked",
      "return_received",
      "refund_initiated",
      "refunded",
      "cancelled",
    ],
    default: "pending",
  },

  // Tracking
  tracking: {
    provider: String, // "Delhivery", "Ekart", "BlueDart"
    awbNumber: String,
    trackingUrl: String,
    estimatedDelivery: Date,
    actualDelivery: Date,
  },

  // Return/cancel
  cancellationReason: String,
  returnReason: String,
  returnInitiatedAt: Date,
  refundAmount: Number,
  refundInitiatedAt: Date,
  refundCompletedAt: Date,

  // Review written for this item?
  reviewId: { type: Schema.Types.ObjectId, ref: "Review" },

})

const OrderSchema = new Schema(
  {
    orderNumber :  { type : String , required : true , unique : true } , // OD-2024-123456789
    user : { type : Schema.Types.ObjectId , ref : "User" , required : true },
    
    items : [OrderItemSchema],

    // Delivery address (snapshot)
    shippingAddress : {
      fullName : { type : String, required : true, },
      phone : { type : String , match : [ /^[6-9]\d{9}$/, "Invalid Phone Number" ] },
      addressLine1 : { type : String , required : true },
      addressLine2 : String,
      city : { type : String , required : true },
      state : { type : String , required : true },
      pincode : String,
      country : String,
    },

    // Pricing breakdown
    pricing: {
      subtotal: Number, // sum of items before discounts
      totalDiscount: Number,
      couponDiscount: Number,
      deliveryCharge: Number,
      packagingFee: Number,
      platformFee: Number,
      totalGst: Number,
      grandTotal: { type: Number, required: true },
    },

    couponApplied: {
      code: String,
      discountAmount: Number,
    },
    
    
    // Payment
    payment: {
      method: {
        type: String,
        enum: [
          "cod",
          "upi",
          "net_banking",
          "credit_card",
          "debit_card",
          "wallet",
          "emi",
          "pay_later",
        ],
      },
      status: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded", "partially_refunded"],
        default: "pending",
      },
      transactionId: String,
      paidAt: Date,
      gateway: String, // "Razorpay", "PayU"
      gatewayOrderId: String,
    },

    // Overall order status
    status: {
      type: String,
      enum: [
        "placed",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "return_in_progress",
        "returned",
      ],
      default: "placed",
    },

    // Status history log
    statusHistory: [
      {
        status: String,
        note: String,
        timestamp: { type: Date, default: Date.now },
        updatedBy: String, // "system", "seller", "admin"
      },
    ],

    notes: String, // buyer's delivery instructions
    isGift: { type: Boolean, default: false },
    giftMessage: String,

  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

OrderSchema.index({ user: 1 });
// OrderSchema.index({ orderNumber: 1 });
OrderSchema.index({ "items.seller": 1 });
OrderSchema.index({ status: 1 });
OrderSchema.index({ createdAt: -1 });


//  Virtuals

OrderSchema.virtual("totalItems").get(function () {
  return this.items.reduce((sum , item) => sum + item.quantity , 0);
});

// Generate Order Number

OrderSchema.pre("save",function(next){
  if(!this.isNew) return next;

  const ts = Date.now().toString(36).toUpperCase();

  const random = Math.random().toString(36).substring(2,6).toUpperCase();

  this.orderNumber = `ORD-${ts}-${random}`;

  next();
})




/* ==========================
   Validate Pricing
========================== */

OrderSchema.pre("save", function(next){

const expected =
this.pricing.subtotal
- this.pricing.totalDiscount
- this.pricing.couponDiscount
+ this.pricing.deliveryCharge
+ this.pricing.packagingFee
+ this.pricing.platformFee
+ this.pricing.totalGst;


const diff = Math.abs(expected - this.pricing.grandTotal);
if(diff > 0.01){

return next(new Error("Grand total mismatch")

);

}

next();

});



// Methods

OrderSchema.methods.cancelOrder = async function(reason){

const allowed = ["placed","confirmed","processing"];

if(!allowed.includes(this.status)){
throw new Error("Order cannot be cancelled");

}

this.status = "cancelled";

this.statusHistory.push({status: "cancelled",note: reason,updatedBy: "customer"});

return this.save();

};


OrderSchema.methods.markDelivered =async function(){
this.status = "delivered";

this.statusHistory.push({status: "delivered",updatedBy: "system"});

return this.save();

};



/* ==========================
   Statics
========================== */

OrderSchema.statics.getUserOrders =function(userId,page=1,limit=10){

const skip =(page-1)*limit;

return this.find({user:userId})

.sort({createdAt:-1})

.skip(skip)

.limit(limit)

.populate("user","name email").populate("items.product");

};



OrderSchema.statics.getSellerOrders =function(sellerId){

return this.find({"items.seller":sellerId});

};

module.exports = mongoose.model("Order", OrderSchema);

