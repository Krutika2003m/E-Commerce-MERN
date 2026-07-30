const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  createCategory,
  getAllCategories,
  getActiveCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.post(
  "/",
  auth,
  authorize("Admin"),
  upload.single("categoryImage"),
  createCategory
);

router.get("/", getAllCategories);

router.get("/active", getActiveCategories);

router.get("/:id", getCategoryById);

router.put(
  "/:id",
  auth,
  authorize("Admin"),
  upload.single("categoryImage"),
  updateCategory
);

router.delete(
  "/:id",
  auth,
  authorize("Admin"),
  deleteCategory
);

module.exports = router;