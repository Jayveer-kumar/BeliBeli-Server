const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.SELLER_JWT_SECRET || "change-this-in-.env";
const JWT_EXPIRES_IN = "7d"; // used when "remember" is true
const JWT_EXPIRES_SHORT = "1d"; // used when "remember" is false

function signSellerToken(seller, remember = true) {
  return jwt.sign(
    { id: seller._id, role: "seller" },
    JWT_SECRET,
    { expiresIn: remember ? JWT_EXPIRES_IN : JWT_EXPIRES_SHORT }
  );
}

function verifySellerToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { signSellerToken, verifySellerToken };