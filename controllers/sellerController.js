const bcrypt = require("bcrypt");
const Seller = require("../models/Seller");
const { signSellerToken } = require("../utils/token");

const SALT_ROUNDS = 12;

const COOKIE_OPTS = (remember) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: (remember ? 7 : 1) * 24 * 60 * 60 * 1000,
});

// Fields safe to send back to the client after auth actions.
function toPublicSeller(seller) {
  return {
    id: seller._id,
    email: seller.email,
    phone: seller.phone,
    businessName: seller.businessName,
    displayName: seller.displayName,
    storeSlug: seller.storeSlug,
    brandLogo: seller.brandLogo,
    tier: seller.tier,
    isKycVerified: seller.isKycVerified,
    isActive: seller.isActive,
    isSuspended: seller.isSuspended,
    rating: seller.rating,
    currentBalance: seller.currentBalance,
    payoutCycle: seller.payoutCycle,
    createdAt: seller.createdAt,
  };
}

// POST /api/seller/register
async function registerSeller(req, res) {
  try {
    const {
      email,
      phone,
      password,
      businessName,
      displayName,
      storeSlug,
      businessType,
      registeredAddress,
      gstin,
      pan,
    } = req.body;

    if (!email || !phone || !password || !businessName || !displayName || !storeSlug) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    const existing = await Seller.findOne({
      $or: [{ email: email.toLowerCase() }, { phone }, { storeSlug }],
    });
    if (existing) {
      const field =
        existing.email === email.toLowerCase()
          ? "email"
          : existing.phone === phone
          ? "phone number"
          : "store URL";
      return res.status(409).json({ message: `This ${field} is already registered` });
    }

    if (gstin) {
      const gstTaken = await Seller.findOne({ gstin: gstin.toUpperCase() });
      if (gstTaken) return res.status(409).json({ message: "This GSTIN is already registered" });
    }
    if (pan) {
      const panTaken = await Seller.findOne({ pan: pan.toUpperCase() });
      if (panTaken) return res.status(409).json({ message: "This PAN is already registered" });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const seller = await Seller.create({
      email: email.toLowerCase(),
      phone,
      passwordHash,
      businessName,
      displayName,
      storeSlug,
      businessType,
      registeredAddress,
      gstin: gstin ? gstin.toUpperCase() : undefined,
      pan: pan ? pan.toUpperCase() : undefined,
    });

    const token = signSellerToken(seller, true);
    res.cookie("seller_token", token, COOKIE_OPTS(true));

    return res.status(201).json({
      message: "Seller account created",
      seller: toPublicSeller(seller),
      token, // also returned for clients that store it themselves (e.g. mobile)
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "One of your details is already registered" });
    }
    console.error("registerSeller error:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

// POST /api/seller/login
async function loginSeller(req, res) {
  try {
    const { identifier, password, remember = true } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({ message: "Enter your email/phone and password" });
    }

    const isEmail = identifier.includes("@");
    const query = isEmail ? { email: identifier.toLowerCase() } : { phone: identifier };

    const seller = await Seller.findOne(query).select("+passwordHash");
    if (!seller) {
      return res.status(401).json({ message: "Incorrect email/phone or password" });
    }
    if (seller.isSuspended) {
      return res.status(403).json({
        message: seller.suspensionReason
          ? `Account suspended: ${seller.suspensionReason}`
          : "Your account has been suspended. Contact support.",
      });
    }

    const valid = await bcrypt.compare(password, seller.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: "Incorrect email/phone or password" });
    }

    const token = signSellerToken(seller, remember);
    res.cookie("seller_token", token, COOKIE_OPTS(remember));

    return res.json({
      message: "Logged in",
      seller: toPublicSeller(seller),
      token,
    });
  } catch (err) {
    console.error("loginSeller error:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

// POST /api/seller/logout
function logoutSeller(req, res) {
  res.clearCookie("seller_token");
  return res.json({ message: "Logged out" });
}

// GET /api/seller/me  (protected — used by frontend on load to check session
// and to decide whether to redirect straight to the dashboard)
async function getCurrentSeller(req, res) {
  try {
    const seller = await Seller.findById(req.sellerId);
    if (!seller) return res.status(404).json({ message: "Seller not found" });
    return res.json({ seller: toPublicSeller(seller) });
  } catch (err) {
    console.error("getCurrentSeller error:", err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

// GET /api/seller/dashboard-summary (protected — example of dashboard data)
async function getDashboardSummary(req, res) {
  try {
    const seller = await Seller.findById(req.sellerId);
    if (!seller) return res.status(404).json({ message: "Seller not found" });

    return res.json({
      seller: toPublicSeller(seller),
      summary: {
        currentBalance: seller.currentBalance,
        payoutCycle: seller.payoutCycle,
        rating: seller.rating,
        tier: seller.tier,
        isKycVerified: seller.isKycVerified,
        // plug in real aggregates (orders, listings, returns) here
      },
    });
  } catch (err) {
    console.error("getDashboardSummary error:", err);
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = {
  registerSeller,
  loginSeller,
  logoutSeller,
  getCurrentSeller,
  getDashboardSummary,
};