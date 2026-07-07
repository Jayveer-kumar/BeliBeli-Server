const Category = require("../models/Category");

// GET /api/categories
// Returns a flat list with parent info 
// or we can just show it flat in the AddProduct dropdown.
async function listCategories(req, res) {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ sortOrder: 1, name: 1 })
      .select("name slug icon parent formType");
    return res.json({ categories });
  } catch (err) {
    console.error("listCategories error:", err);
    return res.status(500).json({ message: "Couldn't load categories" });
  }
}

module.exports = { listCategories };