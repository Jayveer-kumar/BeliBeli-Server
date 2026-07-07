require("dotenv").config()
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const xssClean = require("xss-clean");
const hpp = require("hpp");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const { globalErrorHandler , notFound } = require("./middlewares/errorMiddleware");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");
const productRoutes = require("./routes/productRoutes");
const sellerRoutes = require("./routes/sellerRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

// Category Model for testing

const Category = require("./models/Category");

// data
const { snitchShirtProduct , hpLaptopProduct }  = require("./config/data");

const app = express();

// Body Parsers
app.use(express.json({limit : "10kb"}));
app.use(express.urlencoded({ extended : true }));
app.use(cookieParser());


// CORS  configure 
app.use(cors({
  origin: 'http://localhost:5173', // frontend url
  credentials: true,               // important to send cokkies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));



// Routes

app.get("/belibeli/welcome",async (req,res)=>{
    console.log("Request Recived : at Welcome Route ");
    const user = await User.findOne({email : "arvindgupta@gmail.com"});
    console.log(user);
    
    res.send("welcome to the BeliBeli Mall Your E-Commerce Partner" , user);
})

app.use("/api/auth",authRoutes);
app.use("/api/products",productRoutes);
app.use("/api/products/categories",categoryRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/seller",sellerRoutes);

// 404 Not Found

app.use(notFound);

// Global Error Handler ( LAST middleware )

app.use(globalErrorHandler);

// MongoDB Connect + Server Start

const PORT  = process.env.PORT || 5000;

connectDB();

// insert Data 
const insertData = async (data) =>{
    try {
        await Product.create(data);
        console.log(`${data.title} Inserted Successfully`);
    } catch (err) {
        console.error("Database Seeding Error : ",err);
    }   
}


app.listen(PORT, () => console.log(`Server is Running on Port ${PORT}`));




















// require("dotenv").config();
// const mongoose = require("mongoose");
// const Category = require("./models/Category");

// const CATEGORIES = [
//   { name: "Clothing", slug: "clothing", formType: "clothing" },
//   { name: "Footwear", slug: "footwear", formType: "footwear" },
//   { name: "Laptop / Computers", slug: "laptop", formType: "laptop" },
//   { name: "Headphones / Earphones", slug: "headphone", formType: "headphone" },
//   { name: "Watches", slug: "watch", formType: "watch" },
//   { name: "Bags & Accessories", slug: "accessory", formType: "accessory" },
//   { name: "Other", slug: "other", formType: "other" },
// ];

// async function seed() {
//   if (!process.env.MONGO_URI) {
//     throw new Error("MONGO_URI is missing from .env file");
//   }

//   await mongoose.connect(process.env.MONGO_URI);
//   console.log("Connected. Seeding categories...");

//   for (const cat of CATEGORIES) {
//     // Isse existing items touch nahi honge, naye insert ho jayenge
//     await Category.updateOne({ slug: cat.slug }, { $setOnInsert: cat }, { upsert: true });
//   }

//   const all = await Category.find({}, "name slug _id");
//   console.log("\n✅ Categories in DB (Use these IDs in your dropdowns/payload):");
//   all.forEach((c) => console.log(`  ${c._id} -> ${c.name}`));

//   await mongoose.disconnect();
//   console.log("Done.");
//   process.exit(0); // Script ko safely close karne ke liye
// }

// seed().catch((err) => {
//   console.error("🚨 Seeding failed:", err);
//   process.exit(1);
// });
