const express = require("express");

const router = express.Router({ mergeParams: true });

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  addReview,
  getReviews,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");

// Add a review (Customer only)
router.post("/", auth, authorize("Customer"), addReview);

// Get all reviews for a product (public)
router.get("/", getReviews);

// Update own review (Customer only)
router.put("/:reviewId", auth, authorize("Customer"), updateReview);

// Delete review (owner or Admin)
router.delete("/:reviewId", auth, deleteReview);

module.exports = router;
