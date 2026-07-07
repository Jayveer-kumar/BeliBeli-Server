const { verifySellerToken } = require("../utils/token");

// Reads token from httpOnly cookie "seller_token" first, falls back to
// "Authorization: Bearer <token>" header (useful for mobile clients / Postman).
function requireSellerAuth(req, res, next) {
  const bearer = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;
  const token = req.cookies?.seller_token || bearer;

  if (!token) {
    return res.status(401).json({ message: "Please log in to continue" });
  }

  try {
    const decoded = verifySellerToken(token);
    req.sellerId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Session expired, please log in again" });
  }
}

module.exports = { requireSellerAuth };