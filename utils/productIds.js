const Product = require("../models/Product");

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const ID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function randomCode(length) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)];
  }
  return out;
}

// Ensures the slug is unique by appending a short random suffix on collision.
async function generateUniqueSlug(title) {
  const base = slugify(title);
  let slug = base;
  let attempt = 0;

  // eslint-disable-next-line no-await-in-loop
  while (await Product.exists({ slug })) {
    attempt += 1;
    slug = `${base}-${randomCode(4).toLowerCase()}`;
    if (attempt > 5) break; // extremely unlikely, but avoid infinite loop
  }
  return slug;
}

// Flipkart-style PID: 16 uppercase alphanumeric characters.
async function generateUniquePid() {
  let pid = randomCode(16);
  let attempt = 0;

  // eslint-disable-next-line no-await-in-loop
  while (await Product.exists({ pid })) {
    attempt += 1;
    pid = randomCode(16);
    if (attempt > 5) break;
  }
  return pid;
}

// Builds a readable SKU like MP-<PID6>-<COLOR2>-<SIZE> when the seller
// hasn't supplied their own. Uniqueness is enforced by the schema's
// `unique: true` on save (Mongo will throw E11000 on a real collision).
function generateSku(pid, variant, index) {
  const colorCode = (variant.color?.name || "").slice(0, 3).toUpperCase() || "GEN";
  const sizeCode = (variant.size?.value || "").replace(/\s+/g, "").toUpperCase() || String(index + 1);
  return `MP-${pid.slice(0, 6)}-${colorCode}-${sizeCode}`;
}

module.exports = { slugify, generateUniqueSlug, generateUniquePid, generateSku };