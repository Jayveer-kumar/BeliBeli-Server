const express = require("express");
const router = express.Router();
const { getNewArrivals, getProductDetails , addProduct } = require("../controllers/productController");
const { requireSellerAuth } = require("../middlewares/sellerAuth");

// AddProduct : POST /api/products/addproduct
router.post("/addproduct", requireSellerAuth, addProduct);

// Endpoint: GET /api/products/new-arrivals
router.get("/new-arrivals", getNewArrivals);

// Endpoint: GET /api/products/details/:slug
router.get("/details/:slug", getProductDetails);

module.exports = router;