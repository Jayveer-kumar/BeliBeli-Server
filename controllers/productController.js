// Maan lete hain aapke model ka naam Product hai
const Product = require("../models/Product"); 
const Seller = require("../models/Seller");
const mongoose = require("mongoose");
const { generateUniqueSlug, generateUniquePid, generateSku } = require("../utils/productIds");

const isObjectId = (v) => mongoose.Types.ObjectId.isValid(v);


// 1. Add Product

// Checks the parts of the payload that the Mongoose schema itself won't
// catch clearly (e.g. it would throw a nested ValidationError instead of
// a clean message) — kept separate from schema-level required fields.

function validatePayload(body) {
  const errors = {};
 
  if (!body.title || !body.title.trim()) errors.title = "Product title is required";
  if (!body.category || !isObjectId(body.category)) errors.category = "Select a valid category";
 
  if (!Array.isArray(body.variants) || body.variants.length === 0) {
    errors.variants = "Add at least one variant";
  } else {
    body.variants.forEach((v, i) => {
      const prefix = `variants.${i}`;
      const mrp = Number(v?.pricing?.mrp);
      const sellingPrice = Number(v?.pricing?.sellingPrice);
 
      if (!mrp || mrp <= 0) errors[`${prefix}.pricing.mrp`] = `Variant ${i + 1}: enter a valid MRP`;
      if (!sellingPrice || sellingPrice <= 0)
        errors[`${prefix}.pricing.sellingPrice`] = `Variant ${i + 1}: enter a valid selling price`;
      if (mrp && sellingPrice && sellingPrice > mrp)
        errors[`${prefix}.pricing.sellingPrice`] = `Variant ${i + 1}: selling price can't exceed MRP`;
      if (v?.inventory?.stock != null && Number(v.inventory.stock) < 0)
        errors[`${prefix}.inventory.stock`] = `Variant ${i + 1}: stock can't be negative`;
    });
  }
 
  return errors;
}

exports.addProduct = async (req, res) => {
  console.log("Request Recieved for Adding Product : ");
  try {
    const sellerId = req.sellerId;
    const seller = await Seller.findById(sellerId);
    if (!seller) return res.status(404).json({ message: "Seller not found" });
    if (!seller.isActive || seller.isSuspended) {
      return res.status(403).json({ message: "Your account can't list products right now" });
    }
 
    const errors = validatePayload(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Please fix the highlighted fields", errors });
    }
 
    const {
      title,
      shortTitle,
      brand,
      category,
      categoryPath,
      variants,
      variantAxes,
      highlights,
      description,
      specificationGroups,
      warranty,
      manufacturerInfo,
      showcaseImages,
      platformBadges,
      offerDetails,
      metaTitle,
      metaDescription,
      tags,
      submitForReview,
    } = req.body;
 
    const slug = await generateUniqueSlug(title);
    const pid = await generateUniquePid();
 
    // Fill in SKUs the seller left blank, keep any they set themselves.
    const preparedVariants = variants.map((v, i) => ({
      ...v,
      sku: v.sku?.trim() || generateSku(pid, v, i),
      isDefault: variants.length === 1 ? true : !!v.isDefault,
    }));
 
    // If nobody marked a default variant, default to the first one so the
    // storefront always has something to load initially.
    if (!preparedVariants.some((v) => v.isDefault)) {
      preparedVariants[0].isDefault = true;
    }
 
    const product = new Product({
      title: title.trim(),
      shortTitle,
      slug,
      pid,
      seller: sellerId,
      brand: brand && isObjectId(brand) ? brand : undefined,
      category,
      categoryPath: Array.isArray(categoryPath) ? categoryPath.filter(isObjectId) : [],
      variants: preparedVariants,
      variantAxes,
      highlights,
      description,
      specificationGroups,
      warranty,
      manufacturerInfo,
      showcaseImages,
      platformBadges,
      offerDetails,
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || description?.slice(0, 160),
      tags,
      status: submitForReview ? "pending_review" : "draft",
      publishedAt: undefined,
    });
 
    await product.save();
 
    return res.status(201).json({
      message: submitForReview
        ? "Product submitted for review"
        : "Product saved as draft",
      product,
    });
  } catch (err) {
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0] || "field";
      return res.status(409).json({ message: `Duplicate ${field} — please try again` });
    }
    if (err.name === "ValidationError") {
      const errors = Object.fromEntries(
        Object.entries(err.errors).map(([key, e]) => [key, e.message])
      );
      return res.status(400).json({ message: "Please fix the highlighted fields", errors });
    }
    console.error("addProduct error:", err);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}

// 2. Get New Arrivals (Abhi saare products bhej rahe hain testing ke liye)
exports.getNewArrivals = async (req, res) => {
  console.log("Request Recived for New Arrival : ");
  try {
    // Database se sabhi products fetch karega (abhi sirf 2 hain toh dono milenge)
    // .sort({ createdAt: -1 }) se naye products sabse upar aate hain
    const products = await Product.find({}).sort({ createdAt: -1 }).limit(8);
    
    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "New arrivals fetch karne mein error aaya",
      error: error.message
    });
  }
};

// 3. Get Single Product Details by Slug
exports.getProductDetails = async (req, res) => {
  try {
    const { slug } = req.params;
    
    // URL slug ke basis par product find karein
    const product = await Product.findOne({ slug });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product nahi mila!"
      });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Product details fetch karne mein error aaya",
      error: error.message
    });
  }
};

