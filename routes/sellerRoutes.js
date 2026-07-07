const express = require("express");
const router = express.Router();

const {
  registerSeller,
  loginSeller,
  logoutSeller,
  getCurrentSeller,
  getDashboardSummary,
} = require("../controllers/sellerController");
const {requireSellerAuth} = require("../middlewares/sellerAuth");

// Public
router.post("/register", registerSeller);
router.post("/login", loginSeller);
router.post("/logout", logoutSeller);

// Protected — frontend calls these with the cookie/token to confirm session
router.get("/me", requireSellerAuth, getCurrentSeller);
router.get("/dashboard-summary", requireSellerAuth, getDashboardSummary);

module.exports = router;