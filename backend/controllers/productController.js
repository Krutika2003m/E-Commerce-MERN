const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const Category = require("../models/categoryModel");


// ==========================================
// CREATE PRODUCT
// ==========================================

const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      brandId,
      categoryId,
      price,
      discount,
      quantity,
      isFeatured,
    } = req.body;

    if (
      !name ||
      !description ||
      !brandId ||
      !categoryId ||
      !price ||
      !quantity
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields are mandatory.",
      });
    }

    const brand = await Brand.findById(brandId);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found.",
      });
    }

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const product = await Product.create({
      name,
      description,
      brandId,
      categoryId,
      vendorId: req.user._id,
      price,
      discount,
      quantity,
      mainImage: req.files?.mainImage ? req.files.mainImage[0].filename : "",
      productImages: req.files?.productImages
        ? req.files.productImages.map((f) => f.filename)
        : [],
      isFeatured,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// GET ALL PRODUCTS
// ==========================================

const getAllProducts = async (req, res) => {
  try {
    const {
      search,
      brandId,
      categoryId,
      minPrice,
      maxPrice,
      isAvailable,
      isFeatured,
      sort,
      page = 1,
      limit = 10,
    } = req.query;

    let filter = {};

    // Search
    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    // Brand Filter
    if (brandId) {
      filter.brandId = brandId;
    }

    // Category Filter
    if (categoryId) {
      filter.categoryId = categoryId;
    }

    // Price Filter
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // Availability Filter
    if (typeof isAvailable !== "undefined") {
      filter.isAvailable = isAvailable === "true";
    }

    // Featured Filter
    if (typeof isFeatured !== "undefined") {
      filter.isFeatured = isFeatured === "true";
    }

    // Sorting
    let sortOption = { createdAt: -1 };

    if (sort === "priceAsc") sortOption = { price: 1 };
    if (sort === "priceDesc") sortOption = { price: -1 };
    if (sort === "nameAsc") sortOption = { name: 1 };
    if (sort === "nameDesc") sortOption = { name: -1 };
    if (sort === "latest") sortOption = { createdAt: -1 };
    if (sort === "oldest") sortOption = { createdAt: 1 };

    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .populate("brandId", "brandName")
      .populate("categoryId", "categoryName")
      .populate("vendorId", "name email")
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      totalProducts,
      currentPage: Number(page),
      totalPages: Math.ceil(totalProducts / limit),
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET PRODUCT BY ID
// ==========================================

const getProductById = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id)
      .populate("brandId", "brandName")
      .populate("categoryId", "categoryName")
      .populate("vendorId", "name email");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================================
// UPDATE PRODUCT
// ==========================================

const updateProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const isOwner = product.vendorId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "Admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own products.",
      });
    }

    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.brandId = req.body.brandId || product.brandId;
    product.categoryId = req.body.categoryId || product.categoryId;
    product.price = req.body.price || product.price;
    product.discount = req.body.discount || product.discount;
    product.quantity =
      typeof req.body.quantity !== "undefined"
        ? req.body.quantity
        : product.quantity;

    if (typeof req.body.isAvailable !== "undefined") {
      product.isAvailable = req.body.isAvailable;
    }

    if (typeof req.body.isFeatured !== "undefined") {
      product.isFeatured = req.body.isFeatured;
    }

    if (Number(product.quantity) === 0) {
      product.isAvailable = false;
    }

    if (req.files?.mainImage) {
      product.mainImage = req.files.mainImage[0].filename;
    }

    if (req.files?.productImages) {
      product.productImages = req.files.productImages.map((f) => f.filename);
    }

    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: product,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================================
// DELETE PRODUCT
// ==========================================

const deleteProduct = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const isOwner = product.vendorId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "Admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own products.",
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================================
// GET PRODUCTS BY CATEGORY
// ==========================================

const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      categoryId: req.params.categoryId,
      isAvailable: true,
    }).populate("brandId", "brandName");

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// GET PRODUCTS BY BRAND
// ==========================================

const getProductsByBrand = async (req, res) => {
  try {
    const products = await Product.find({
      brandId: req.params.brandId,
      isAvailable: true,
    }).populate("categoryId", "categoryName");

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// GET PRODUCTS BY VENDOR (public)
// ==========================================

const getProductsByVendor = async (req, res) => {
  try {
    const products = await Product.find({
      vendorId: req.params.vendorId,
      isAvailable: true,
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// GET LOGGED-IN VENDOR'S PRODUCTS
// ==========================================

const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ vendorId: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// GET FEATURED / LATEST / TOP-RATED PRODUCTS
// ==========================================

const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({
      isFeatured: true,
      isAvailable: true,
    }).limit(12);

    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getLatestProducts = async (req, res) => {
  try {
    const products = await Product.find({ isAvailable: true })
      .sort({ createdAt: -1 })
      .limit(12);

    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getTopRatedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isAvailable: true })
      .sort({ averageRating: -1 })
      .limit(12);

    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getProductsByBrand,
  getProductsByVendor,
  getMyProducts,
  getFeaturedProducts,
  getLatestProducts,
  getTopRatedProducts,
};