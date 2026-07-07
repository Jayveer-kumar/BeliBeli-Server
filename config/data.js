const mongoose = require("mongoose");
// ============================================================
// EXAMPLE 1: Snitch T-Shirt (Apparel)
// ============================================================

// const snitchShirtProduct = {
//   title: "Snitch Men Regular Fit Checkered Button Down Collar Casual Shirt",
//   shortTitle: "Snitch Men Checkered Casual Shirt",
//   slug: "snitch-men-regular-fit-checkered-shirt-mp-ss1097",
//   pid: "SHTHM8NYZCJSBHHZ",

//   seller: "<seller_id>",  // Snitch's seller account
//   brand: "<brand_id>",    // Snitch brand
//   category: "<category_id>", // Men > Shirts > Casual Shirts

//   // Each color = group of variants with different sizes
//   variants: [
//     {
//       sku: "MP-SS1097-01-DG-S",
//       styleCode: "MP-SS1097-01",
//       color: {
//         name: "Dark Grey",
//         brandColorName: "Dark Grey",
//         hexCode: "#3a3a3a",
//         swatchImage: "https://cdn.example.com/snitch-shirt-dark-grey-swatch.jpg",
//       },
//       size: {
//         value: "S",
//         label: "S",
//         sizeChartUrl: "https://www.flipkart.com/rv/sizechart?pid=SHTHM8NYZCJSBHHZ",
//       },
//       pricing: { mrp: 2499, sellingPrice: 825, discountPercent: 67 },
//       inventory: { stock: 15, isAvailable: true },
//       images: [
//         { url: "https://cdn.example.com/snitch-dg-front.jpg", angle: "front", isPrimary: true },
//         { url: "https://cdn.example.com/snitch-dg-back.jpg",  angle: "back" },
//         { url: "https://cdn.example.com/snitch-dg-detail.jpg", angle: "detail" },
//       ],
//       isDefault: false,
//     },
//     {
//       sku: "MP-SS1097-01-DG-L",
//       styleCode: "MP-SS1097-01",
//       color: {
//         name: "Dark Grey",
//         brandColorName: "Dark Grey",
//         hexCode: "#3a3a3a",
//         swatchImage: "https://cdn.example.com/snitch-shirt-dark-grey-swatch.jpg",
//       },
//       size: { value: "L", label: "L" },
//       pricing: { mrp: 2499, sellingPrice: 825, discountPercent: 67 },
//       inventory: { stock: 8, isAvailable: true },
//       images: [
//         { url: "https://cdn.example.com/snitch-dg-front.jpg", angle: "front", isPrimary: true },
//         { url: "https://cdn.example.com/snitch-dg-back.jpg",  angle: "back" },
//       ],
//       isDefault: true, // This variant loads by default
//     },
//     {
//       sku: "MP-SS1097-01-WH-L",
//       color: {
//         name: "White",
//         hexCode: "#f5f5f5",
//         swatchImage: "https://cdn.example.com/snitch-shirt-white-swatch.jpg",
//       },
//       size: { value: "L", label: "L" },
//       pricing: { mrp: 2499, sellingPrice: 899 },
//       inventory: { stock: 12, isAvailable: true },
//       images: [
//         { url: "https://cdn.example.com/snitch-wh-front.jpg", angle: "front", isPrimary: true },
//       ],
//       isDefault: false,
//     },
//   ],

//   // These axes drive the selector UI (color swatches + size buttons)
//   variantAxes: [
//     { axis: "color", label: "Select Colour", displayType: "swatch" },
//     { axis: "size",  label: "Select Size",   displayType: "button" },
//   ],

//   highlights: [
//     "Pack of 1",
//     "Fabric: Cotton Blend",
//     "Sleeve: Full Sleeve",
//     "Pattern: Checkered",
//     "Collar: Button Down",
//     "Color: Grey, Multicolor",
//   ],

//   description: null, // No description for this product (description is optional)

//   specificationGroups: [
//     {
//       groupName: "General",
//       attributes: [
//         { key: "brand",          label: "Brand",          value: "Snitch" },
//         { key: "style_code",     label: "Style Code",     value: "MP-SS1097-01" },
//         { key: "closure",        label: "Closure",        value: "Buttoned" },
//         { key: "fit",            label: "Fit",            value: "Regular" },
//         { key: "fabric",         label: "Fabric",         value: "Cotton Blend" },
//         { key: "sleeve",         label: "Sleeve",         value: "Full Sleeve" },
//         { key: "pattern",        label: "Pattern",        value: "Checkered" },
//         { key: "reversible",     label: "Reversible",     value: "No" },
//         { key: "collar",         label: "Collar",         value: "Button Down" },
//         { key: "color",          label: "Color",          value: "Grey, Multicolor" },
//         { key: "fabric_care",    label: "Fabric Care",    value: "Regular Machine Wash" },
//         { key: "suitable_for",   label: "Suitable For",   value: "Western Wear" },
//         { key: "hem",            label: "Hem",            value: "Curved" },
//         { key: "net_quantity",   label: "Net Quantity",   value: "1" },
//         { key: "ideal_for",      label: "Ideal For",      value: "Men" },
//         { key: "shirt_length",   label: "Shirt Length",   value: "Hip Length" },
//         { key: "occasion",       label: "Occasion",       value: "Casual" },
//         { key: "ornamentation",  label: "Ornamentation",  value: "None" },
//         { key: "print_type",     label: "Print Type",     value: "Plaid" },
//         { key: "surface_styling",label: "Surface Styling",value: "Pockets" },
//         { key: "trend",          label: "Trend",          value: "Checks and Plaids" },
//       ],
//     },
//   ],

//   warranty: null, // No warranty for apparel

//   manufacturerInfo: {
//     genericName: "Shirt",
//     countryOfOrigin: "India",
//     manufacturerName: "Snitch Apparels Private Limited",
//     manufacturerAddress: "Surana Arcade 4th Cross Lal Bagh Main Rd Bengaluru 560027",
//     packerName: "Snitch Apparels Private Limited",
//     packerAddress: "Surana Arcade 4th Cross Lal Bagh Main Rd Bengaluru 560027",
//     netQuantity: "1",
//   },

//   platformBadges: {
//     isAssured: true,
//     isCashOnDeliveryAvailable: true,
//     fulfillmentType: "platform",
//   },

//   status: "active",
//   isActive: true,
// };

const snitchShirtProduct = {
  title: "Snitch Men Regular Fit Checkered Button Down Collar Casual Shirt",
  shortTitle: "Snitch Men Checkered Casual Shirt",
  slug: "snitch-men-regular-fit-checkered-shirt-mp-ss1097",
  pid: "SHTHM8NYZCJSBHHZ",

  seller: new mongoose.Types.ObjectId(),  // Snitch's seller account
  brand: new mongoose.Types.ObjectId(),    // Snitch brand
  category: new mongoose.Types.ObjectId(), // Men > Shirts > Casual Shirts

  // Each color = group of variants with different sizes
  variants: [
    {
      sku: "MP-SS1097-01-DG-S",
      styleCode: "MP-SS1097-01",
      color: {
        name: "Dark Grey",
        brandColorName: "Dark Grey",
        hexCode: "#3a3a3a",
        swatchImage: "https://cdn.example.com/snitch-shirt-dark-grey-swatch.jpg",
      },
      size: {
        value: "S",
        label: "S",
        sizeChartUrl: "https://www.flipkart.com/rv/sizechart?pid=SHTHM8NYZCJSBHHZ",
      },
      pricing: { mrp: 2499, sellingPrice: 825, discountPercent: 67 },
      inventory: { stock: 15, isAvailable: true },
      images: [
        { url: "https://cdn.example.com/snitch-dg-front.jpg", angle: "front", isPrimary: true },
        { url: "https://cdn.example.com/snitch-dg-back.jpg",  angle: "back" },
        { url: "https://cdn.example.com/snitch-dg-detail.jpg", angle: "detail" },
      ],
      isDefault: false,
    },
    {
      sku: "MP-SS1097-01-DG-L",
      styleCode: "MP-SS1097-01",
      color: {
        name: "Dark Grey",
        brandColorName: "Dark Grey",
        hexCode: "#3a3a3a",
        swatchImage: "https://cdn.example.com/snitch-shirt-dark-grey-swatch.jpg",
      },
      size: { value: "L", label: "L" },
      pricing: { mrp: 2499, sellingPrice: 825, discountPercent: 67 },
      inventory: { stock: 8, isAvailable: true },
      images: [
        { url: "https://cdn.example.com/snitch-dg-front.jpg", angle: "front", isPrimary: true },
        { url: "https://cdn.example.com/snitch-dg-back.jpg",  angle: "back" },
      ],
      isDefault: true, // This variant loads by default
    },
    {
      sku: "MP-SS1097-01-WH-L",
      color: {
        name: "White",
        hexCode: "#f5f5f5",
        swatchImage: "https://cdn.example.com/snitch-shirt-white-swatch.jpg",
      },
      size: { value: "L", label: "L" },
      pricing: { mrp: 2499, sellingPrice: 899 },
      inventory: { stock: 12, isAvailable: true },
      images: [
        { url: "https://cdn.example.com/snitch-wh-front.jpg", angle: "front", isPrimary: true },
      ],
      isDefault: false,
    },
  ],

  // These axes drive the selector UI (color swatches + size buttons)
  variantAxes: [
    { axis: "color", label: "Select Colour", displayType: "swatch" },
    { axis: "size",  label: "Select Size",   displayType: "button" },
  ],

  highlights: [
    "Pack of 1",
    "Fabric: Cotton Blend",
    "Sleeve: Full Sleeve",
    "Pattern: Checkered",
    "Collar: Button Down",
    "Color: Grey, Multicolor",
  ],

  description: null, // No description for this product (description is optional)

  specificationGroups: [
    {
      groupName: "General",
      attributes: [
        { key: "brand",          label: "Brand",          value: "Snitch" },
        { key: "style_code",     label: "Style Code",     value: "MP-SS1097-01" },
        { key: "closure",        label: "Closure",        value: "Buttoned" },
        { key: "fit",            label: "Fit",            value: "Regular" },
        { key: "fabric",         label: "Fabric",         value: "Cotton Blend" },
        { key: "sleeve",         label: "Sleeve",         value: "Full Sleeve" },
        { key: "pattern",        label: "Pattern",        value: "Checkered" },
        { key: "reversible",     label: "Reversible",     value: "No" },
        { key: "collar",         label: "Collar",         value: "Button Down" },
        { key: "color",          label: "Color",          value: "Grey, Multicolor" },
        { key: "fabric_care",    label: "Fabric Care",    value: "Regular Machine Wash" },
        { key: "suitable_for",   label: "Suitable For",   value: "Western Wear" },
        { key: "hem",            label: "Hem",            value: "Curved" },
        { key: "net_quantity",   label: "Net Quantity",   value: "1" },
        { key: "ideal_for",      label: "Ideal For",      value: "Men" },
        { key: "shirt_length",   label: "Shirt Length",   value: "Hip Length" },
        { key: "occasion",       label: "Occasion",       value: "Casual" },
        { key: "ornamentation",  label: "Ornamentation",  value: "None" },
        { key: "print_type",     label: "Print Type",     value: "Plaid" },
        { key: "surface_styling",label: "Surface Styling",value: "Pockets" },
        { key: "trend",          label: "Trend",          value: "Checks and Plaids" },
      ],
    },
  ],

  warranty: null, // No warranty for apparel

  manufacturerInfo: {
    genericName: "Shirt",
    countryOfOrigin: "India",
    manufacturerName: "Snitch Apparels Private Limited",
    manufacturerAddress: "Surana Arcade 4th Cross Lal Bagh Main Rd Bengaluru 560027",
    packerName: "Snitch Apparels Private Limited",
    packerAddress: "Surana Arcade 4th Cross Lal Bagh Main Rd Bengaluru 560027",
    netQuantity: "1",
  },

  platformBadges: {
    isAssured: true,
    isCashOnDeliveryAvailable: true,
    fulfillmentType: "platform",
  },

  status: "active",
  isActive: true,
};

// ============================================================
// EXAMPLE 2: HP Laptop (Electronics)
// ============================================================

// const hpLaptopProduct = {
//   title: "HP 15 (i5 14th Gen) Intel Core 5 120U - (16 GB/512 GB SSD/Windows 11 Home) Laptop",
//   shortTitle: "HP 15 Intel Core 5 120U 16GB 512GB SSD Laptop",
//   slug: "hp-15-intel-core5-120u-16gb-512gb-ssd-windows11",
//   pid: "COMHDZVEH5XGAYBF",

//   seller: "<seller_id>", // SVPeripherals seller
//   brand: "<hp_brand_id>",
//   category: "<laptops_category_id>",

//   variants: [
//     {
//       sku: "HP15-CORE5-8GB-512-156",
//       color: {
//         name: "Silver",
//         hexCode: "#c0c0c0",
//         swatchImage: "https://cdn.example.com/hp15-silver-swatch.jpg",
//       },
//       size: { value: "15.6 Inch", label: "15.6 Inch" },
//       // Electronics can have extra option axes like RAM
//       additionalOptions: [
//         { key: "ram",     label: "System Memory", value: "8 GB" },
//         { key: "storage", label: "Storage",        value: "512 GB" },
//       ],
//       pricing: {
//         mrp: 69629,
//         sellingPrice: 65990,
//         discountPercent: 5,
//         protectPromiseFee: 306,
//       },
//       inventory: {
//         stock: 1,
//         isAvailable: true,
//         stockLabel: "1 left",
//       },
//       images: [
//         { url: "https://cdn.example.com/hp15-front.jpg",  angle: "front", isPrimary: true },
//         { url: "https://cdn.example.com/hp15-open.jpg",   angle: "back" },
//         { url: "https://cdn.example.com/hp15-ports.jpg",  angle: "detail" },
//         { url: "https://cdn.example.com/hp15-closed.jpg", angle: "lifestyle" },
//       ],
//       isDefault: false,
//     },
//     {
//       sku: "HP15-CORE5-16GB-512-156",
//       color: {
//         name: "Silver",
//         hexCode: "#c0c0c0",
//         swatchImage: "https://cdn.example.com/hp15-silver-swatch.jpg",
//       },
//       size: { value: "15.6 Inch", label: "15.6 Inch" },
//       additionalOptions: [
//         { key: "ram",     label: "System Memory", value: "16 GB" },
//         { key: "storage", label: "Storage",        value: "512 GB" },
//       ],
//       pricing: {
//         mrp: 69629,
//         sellingPrice: 65990,
//         discountPercent: 5,
//         protectPromiseFee: 306,
//       },
//       inventory: {
//         stock: 7,
//         isAvailable: true,
//       },
//       images: [
//         { url: "https://cdn.example.com/hp15-front.jpg", angle: "front", isPrimary: true },
//       ],
//       isDefault: true,
//     },
//   ],

//   variantAxes: [
//     { axis: "ram",   label: "System Memory", displayType: "button" },
//     { axis: "size",  label: "Screen Size",   displayType: "button" },
//     { axis: "color", label: "Colour",        displayType: "swatch" },
//   ],

//   highlights: [
//     "Intel Core 5 — Powerful performance for seamless multitasking",
//     "16 GB | 512 GB — Smooth gaming and video editing experience",
//     "15.6 Inch | Full HD Display — Clear and detailed visuals",
//     "Intel Integrated — Efficient graphics for everyday use",
//     "1.59 Kg — Lightweight and easy to carry",
//   ],

//   description: `Work seamlessly with the HP Laptop featuring an Intel Core i5-120U processor and Intel Iris Xe graphics to create seamless multitasking and crisp visuals. Get up to 7 hours and 45 minutes of battery life with fast charging support. With 16 GB RAM and 512 GB SSD, speed and performance come together. Communicate clearly with an FHD camera and dual mics. A 39.62 cm (15.6) anti-glare display and eco-friendly design finish it off.`,

//   showcaseImages: [
//     { url: "https://cdn.example.com/hp15-showcase1.jpg", angle: "lifestyle" },
//     { url: "https://cdn.example.com/hp15-showcase2.jpg", angle: "detail" },
//   ],

//   specificationGroups: [
//     {
//       groupName: "Processor and Memory Features",
//       attributes: [
//         { key: "processor_brand",    label: "Processor Brand",    value: "Intel" },
//         { key: "processor_name",     label: "Processor Name",     value: "Core 5" },
//         { key: "processor_variant",  label: "Processor Variant",  value: "120U" },
//         { key: "clock_speed",        label: "Clock Speed",        value: "up to 4.6 GHz" },
//         { key: "cache",              label: "Cache",              value: "12 MB" },
//         { key: "number_of_cores",    label: "Number of Cores",    value: "10" },
//         { key: "chipset",            label: "Chipset",            value: "Intel Integrated SoC" },
//         { key: "ram",                label: "RAM",                value: "16 GB" },
//         { key: "ram_type",           label: "RAM Type",           value: "DDR4" },
//         { key: "ssd",                label: "SSD",                value: "Yes" },
//         { key: "ssd_capacity",       label: "SSD Capacity",       value: "512 GB", unit: "GB" },
//         { key: "storage_type",       label: "Storage Type",       value: "SSD" },
//       ],
//     },
//     {
//       groupName: "Display Features",
//       attributes: [
//         { key: "screen_size",      label: "Screen Size",      value: "39.62 cm (15.6 inch)" },
//         { key: "screen_resolution",label: "Screen Resolution", value: "1920 x 1080 (FHD)" },
//         { key: "screen_type",      label: "Screen Type",      value: "Anti-Glare" },
//       ],
//     },
//     {
//       groupName: "Graphics Features",
//       attributes: [
//         { key: "graphic_processor", label: "Graphic Processor", value: "Intel Integrated Iris Xe" },
//         { key: "graphics_memory",   label: "Graphics Memory",   value: "Shared" },
//       ],
//     },
//     {
//       groupName: "Operating System and Battery Features",
//       attributes: [
//         { key: "os",              label: "Operating System",    value: "Windows 11 Home" },
//         { key: "battery_type",    label: "Battery Type",        value: "3-cell" },
//         { key: "battery_life",    label: "Battery Life",        value: "Up to 7 hr 45 min" },
//         { key: "fast_charging",   label: "Fast Charging",       value: "Yes" },
//       ],
//     },
//   ],

//   warranty: {
//     summary: "1 Year Onsite Warranty",
//     coveredItems: ["Manufacturing Defects"],
//     notCoveredItems: ["Physical Damage"],
//     serviceType: "onsite",
//     durationMonths: 12,
//   },

//   manufacturerInfo: {
//     genericName: "Computers",
//     countryOfOrigin: "China",
//     importerName: "HP India Sales Pvt. Ltd.",
//     importerAddress: "24 Salarpuria Arena, Hosur Main Road, Adugodi, Bangalore-560030",
//   },

//   offerDetails: {
//     bankOffers: [
//       {
//         bankName: "SBI",
//         offerType: "cashback",
//         description: "5% Cashback | ₹1,500 Free Vouchers on Flipkart SBI Credit Card",
//         maxDiscount: 1500,
//       },
//     ],
//   },

//   platformBadges: {
//     isAssured: true,
//     isCashOnDeliveryAvailable: true,
//     fulfillmentType: "seller",
//   },

//   status: "active",
//   isActive: true,
// };


const hpLaptopProduct = {
  title: "HP 15 (i5 14th Gen) Intel Core 5 120U - (16 GB/512 GB SSD/Windows 11 Home) Laptop",
  shortTitle: "HP 15 Intel Core 5 120U 16GB 512GB SSD Laptop",
  slug: "hp-15-intel-core5-120u-16gb-512gb-ssd-windows11",
  pid: "COMHDZVEH5XGAYBF",

  seller: new mongoose.Types.ObjectId(), // SVPeripherals seller
  brand: new mongoose.Types.ObjectId(),
  category: new mongoose.Types.ObjectId(),

  variants: [
    {
      sku: "HP15-CORE5-8GB-512-156",
      color: {
        name: "Silver",
        hexCode: "#c0c0c0",
        swatchImage: "https://cdn.example.com/hp15-silver-swatch.jpg",
      },
      size: { value: "15.6 Inch", label: "15.6 Inch" },
      // Electronics can have extra option axes like RAM
      additionalOptions: [
        { key: "ram",     label: "System Memory", value: "8 GB" },
        { key: "storage", label: "Storage",        value: "512 GB" },
      ],
      pricing: {
        mrp: 69629,
        sellingPrice: 65990,
        discountPercent: 5,
        protectPromiseFee: 306,
      },
      inventory: {
        stock: 1,
        isAvailable: true,
        stockLabel: "1 left",
      },
      images: [
        { url: "https://cdn.example.com/hp15-front.jpg",  angle: "front", isPrimary: true },
        { url: "https://cdn.example.com/hp15-open.jpg",   angle: "back" },
        { url: "https://cdn.example.com/hp15-ports.jpg",  angle: "detail" },
        { url: "https://cdn.example.com/hp15-closed.jpg", angle: "lifestyle" },
      ],
      isDefault: false,
    },
    {
      sku: "HP15-CORE5-16GB-512-156",
      color: {
        name: "Silver",
        hexCode: "#c0c0c0",
        swatchImage: "https://cdn.example.com/hp15-silver-swatch.jpg",
      },
      size: { value: "15.6 Inch", label: "15.6 Inch" },
      additionalOptions: [
        { key: "ram",     label: "System Memory", value: "16 GB" },
        { key: "storage", label: "Storage",        value: "512 GB" },
      ],
      pricing: {
        mrp: 69629,
        sellingPrice: 65990,
        discountPercent: 5,
        protectPromiseFee: 306,
      },
      inventory: {
        stock: 7,
        isAvailable: true,
      },
      images: [
        { url: "https://cdn.example.com/hp15-front.jpg", angle: "front", isPrimary: true },
      ],
      isDefault: true,
    },
  ],

  variantAxes: [
    { axis: "ram",   label: "System Memory", displayType: "button" },
    { axis: "size",  label: "Screen Size",   displayType: "button" },
    { axis: "color", label: "Colour",        displayType: "swatch" },
  ],

  highlights: [
    "Intel Core 5 — Powerful performance for seamless multitasking",
    "16 GB | 512 GB — Smooth gaming and video editing experience",
    "15.6 Inch | Full HD Display — Clear and detailed visuals",
    "Intel Integrated — Efficient graphics for everyday use",
    "1.59 Kg — Lightweight and easy to carry",
  ],

  description: `Work seamlessly with the HP Laptop featuring an Intel Core i5-120U processor and Intel Iris Xe graphics to create seamless multitasking and crisp visuals. Get up to 7 hours and 45 minutes of battery life with fast charging support. With 16 GB RAM and 512 GB SSD, speed and performance come together. Communicate clearly with an FHD camera and dual mics. A 39.62 cm (15.6) anti-glare display and eco-friendly design finish it off.`,

  showcaseImages: [
    { url: "https://cdn.example.com/hp15-showcase1.jpg", angle: "lifestyle" },
    { url: "https://cdn.example.com/hp15-showcase2.jpg", angle: "detail" },
  ],

  specificationGroups: [
    {
      groupName: "Processor and Memory Features",
      attributes: [
        { key: "processor_brand",    label: "Processor Brand",    value: "Intel" },
        { key: "processor_name",     label: "Processor Name",     value: "Core 5" },
        { key: "processor_variant",  label: "Processor Variant",  value: "120U" },
        { key: "clock_speed",        label: "Clock Speed",        value: "up to 4.6 GHz" },
        { key: "cache",              label: "Cache",              value: "12 MB" },
        { key: "number_of_cores",    label: "Number of Cores",    value: "10" },
        { key: "chipset",            label: "Chipset",            value: "Intel Integrated SoC" },
        { key: "ram",                label: "RAM",                value: "16 GB" },
        { key: "ram_type",           label: "RAM Type",           value: "DDR4" },
        { key: "ssd",                label: "SSD",                value: "Yes" },
        { key: "ssd_capacity",       label: "SSD Capacity",       value: "512 GB", unit: "GB" },
        { key: "storage_type",       label: "Storage Type",       value: "SSD" },
      ],
    },
    {
      groupName: "Display Features",
      attributes: [
        { key: "screen_size",      label: "Screen Size",      value: "39.62 cm (15.6 inch)" },
        { key: "screen_resolution",label: "Screen Resolution", value: "1920 x 1080 (FHD)" },
        { key: "screen_type",      label: "Screen Type",      value: "Anti-Glare" },
      ],
    },
    {
      groupName: "Graphics Features",
      attributes: [
        { key: "graphic_processor", label: "Graphic Processor", value: "Intel Integrated Iris Xe" },
        { key: "graphics_memory",   label: "Graphics Memory",   value: "Shared" },
      ],
    },
    {
      groupName: "Operating System and Battery Features",
      attributes: [
        { key: "os",              label: "Operating System",    value: "Windows 11 Home" },
        { key: "battery_type",    label: "Battery Type",        value: "3-cell" },
        { key: "battery_life",    label: "Battery Life",        value: "Up to 7 hr 45 min" },
        { key: "fast_charging",   label: "Fast Charging",       value: "Yes" },
      ],
    },
  ],

  warranty: {
    summary: "1 Year Onsite Warranty",
    coveredItems: ["Manufacturing Defects"],
    notCoveredItems: ["Physical Damage"],
    serviceType: "onsite",
    durationMonths: 12,
  },

  manufacturerInfo: {
    genericName: "Computers",
    countryOfOrigin: "China",
    importerName: "HP India Sales Pvt. Ltd.",
    importerAddress: "24 Salarpuria Arena, Hosur Main Road, Adugodi, Bangalore-560030",
  },

  offerDetails: {
    bankOffers: [
      {
        bankName: "SBI",
        offerType: "cashback",
        description: "5% Cashback | ₹1,500 Free Vouchers on Flipkart SBI Credit Card",
        maxDiscount: 1500,
      },
    ],
  },

  platformBadges: {
    isAssured: true,
    isCashOnDeliveryAvailable: true,
    fulfillmentType: "seller",
  },

  status: "active",
  isActive: true,
};

module.exports = { snitchShirtProduct, hpLaptopProduct };