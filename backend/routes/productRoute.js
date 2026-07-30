const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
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
} = require("../controllers/productController");

const reviewRouter = require("./reviewRoute");

const productImageUpload = upload.fields([
  { name: "mainImage", maxCount: 1 },
  { name: "productImages", maxCount: 5 },
]);

// Nested review routes: /api/products/:productId/reviews
router.use("/:productId/reviews", reviewRouter);

// Create Product (Admin & Vendor)
router.post("/", auth, authorize("Admin", "Vendor"), productImageUpload, createProduct);

// Static/fixed routes MUST come before "/:id"
router.get("/", getAllProducts);
router.get("/featured", getFeaturedProducts);
router.get("/latest", getLatestProducts);
router.get("/top-rated", getTopRatedProducts);
router.get("/my-products", auth, authorize("Vendor"), getMyProducts);
router.get("/category/:categoryId", getProductsByCategory);
router.get("/brand/:brandId", getProductsByBrand);
router.get("/vendor/:vendorId", getProductsByVendor);

// Get Product By ID
router.get("/:id", getProductById);

// Update Product (Admin or owning Vendor)
router.put("/:id", auth, authorize("Admin", "Vendor"), productImageUpload, updateProduct);

// Delete Product (Admin or owning Vendor)
router.delete("/:id", auth, authorize("Admin", "Vendor"), deleteProduct);

module.exports = router;
