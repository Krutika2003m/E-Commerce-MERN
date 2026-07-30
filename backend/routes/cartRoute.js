const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  addToCart,
  getMyCart,
  updateCartQuantity,
  removeCartItem,
  clearCart,
} = require("../controllers/cartController");

router.post("/", auth, authorize("Customer"), addToCart);

router.get("/", auth, authorize("Customer"), getMyCart);

router.put("/", auth, authorize("Customer"), updateCartQuantity);

router.delete("/:productId", auth, authorize("Customer"), removeCartItem);

router.delete("/", auth, authorize("Customer"), clearCart);

module.exports = router;