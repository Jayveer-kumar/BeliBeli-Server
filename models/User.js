const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const AddressSchema = new mongoose.Schema({
  label: { type: String, enum: ["home", "work", "other"], default: "home" },
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  pincode: { type: String, required: true },
  addressLine1: { type: String, required: true },
  addressLine2: String,
  landmark: String,
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: "India" },
  isDefault: { type: Boolean, default: false },
});

const userSchema = new mongoose.Schema(
    {
        name: { type : String , required : true , trim : true},
        email : {
            type : String,
            required :  [true , "Email is required"],
            unique : true,
            lowercase : true,
            trim : true,
            match : [/\S+@\S+\.\S+/ , "Please use a valid email adddress."]
        },
        passwordHash : {
            type : String ,
            required : [true , "Password is required."],
            minlength : [8,"Password must be atleast 8 characters long"],
            select : false // Security : API queries me password by default leak nahi hoga
        },
        phone : {
            type : String,
            trim : true,
        },
        gender : {
            type : String,
            enum : ["Male","Female","Other","Prefer not to say"],
            default : "Prefer not to say"
        },
        dob : {
            type : Date
        },
        role : {
            type : String,
            enum : ["user","admin","manager"],
            default : "user"
        } ,
        // Multiple Addresses Array
        addresses : [AddressSchema],

        // E-commerce Specific Relationships ( Referencing other model )

        wishlist : [{type : mongoose.Schema.Types.ObjectId, ref : "Product" }],

        /* 
       Note: Production me Orders ko User model me array rakhne ki jagah 
       Order Schema me `user: ObjectId` ka ref dena jyada scalable hota hai.
       But shortcut access ke liye hum yahan list bhi track kar sakte hain.
       */
        
       orders : [{ type : mongoose.Schema.Types.ObjectId, ref : "Order" }],
       // Account Status & Security
       isActive : { type : Boolean, default : true },

       isEmailVerified : { type : Boolean, default : false },
       isPhoneVerified: { type: Boolean, default: false },

       rewardPoints: { type: Number, default: 0 },

       // Verification & Auth tokens
       emailVerifyToken : String,
       emailVerifyExpire : Date,
       resetPasswordToken : String,
       resetPasswordExpire : Date,

       // For social login support 
       provider : {
        type : String,
        enum : ["local","google","facebook"],
        default : "local"
       },
       providerId : {
        type : String
       }
        
    } ,
    {
        timestamps : true , // Automating createdAt & updatedAt fields
        toJSON : { virtuals : true },
        toObject : { virtuals : true }
    }
);


// Middlewares & Methods

// Virtual Fields : Full Name combine karne ke liye ( DB me save nahi hota , runtime par banta hai )

userSchema.virtual("fullName").get(function(){
    return `${this.firstName} ${this.lastName}`;
});

// Pre-save hook : Password ko automatic hash karne ke liye

userSchema.pre("save",async function (next) {
    if(!this.isModified("passwordHash")) return next();

    const salt = await bcrypt.genSalt(10);
    this.passwordHash = await bcrypt.hash(this.passwordHash , salt);
    // next();
});

// Method  : Password match checking

userSchema.methods.matchPassword = async function (enteredPass) {
    return await bcrypt.compare(enteredPass,this.passwordHash);
}

// Method : Generate Email Verification Token

userSchema.methods.getEmailVerifyToken = function () {
  this.emailVerifyToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  this.emailVerifyExpire = Date.now() + 15 * 60 * 1000; // 15 minutes validity
  return token;
};

// UserSchema.index({ email: 1 });
// UserSchema.index({ phone: 1 });

module.exports = mongoose.model("User",userSchema);