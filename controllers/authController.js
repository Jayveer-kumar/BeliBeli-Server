const User =  require("../models/User");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { AppError , catchAsync } = require("../middlewares/errorMiddleware");

// Helper function to sign JWT Token

const signToken = (id) => {
    return jwt.sign({ id },process.env.JWT_SECRET,{
        expiresIn : process.env.JWT_EXPIRES_IN || "30d",
    });
};

// Helper Function to create and send token response 

const createSendToken = (user , statusCode , res) => {
    const token = signToken(user._id);

    // Hide password from output
    user.passwordHash = undefined;

    res.status(statusCode).json({
        status : "success",
        token,
        data : { user}
    });
};

exports.signup = catchAsync(async (req,res,next) => {
    const { name , email , password  } = req.body;

    // 1. check if user already exists
    const existingUser = await User.findOne({email});
    if(existingUser){
        return next(new AppError("Email is already registred",400));        
    }

    // 2. create new user
    const newUser = await User.create({
        name,email,passwordHash : password
    });

    // 3. Send Token 
    createSendToken(newUser , 201 , res);
});

// Login Controller

exports.login = catchAsync(async (req, res, next) => {
  console.log("Request Recived for Login");
  console.log("req.body",req.body);  
  const { email, password } = req.body;

  // Check if email and password exist in req body
  if (!email || !password) {
    return next(new AppError("Please provide email and password.", 400));
  }

  // 2. Find user & explicitly select passwordHash (because select: false in schema)
  const user = await User.findOne({ email }).select("+passwordHash");

  // 3. Check if user exists and password is correct
  // (Fix applied in matchPassword call below to map your schema field)
  if (!user || !(await user.matchPassword(password))) {
    return next(new AppError("Incorrect email or password.", 401));
  }

  // 4. Check if user account is active
  if (!user.isActive) {
    return next(new AppError("Your account has been deactivated.", 403));
  }

  // 5. Everything ok, send token
  createSendToken(user, 200, res);
  
});