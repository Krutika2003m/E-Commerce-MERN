const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  getVendorOrders,
} = require("../controllers/orderController");

// Place order (Customer only)
router.post("/", auth, authorize("Customer"), placeOrder);

// Get logged-in user's orders (Customer)
router.get("/my-orders", auth, authorize("Customer"), getMyOrders);

// Get vendor's orders (Vendor only) — must come before /:id
router.get("/vendor-orders", auth, authorize("Vendor"), getVendorOrders);

// Get all orders (Admin only) — must come before /:id
router.get("/", auth, authorize("Admin"), getAllOrders);

// Get order by ID (owner, Admin, or Vendor on the order)
router.get("/:id", auth, getOrderById);

// Cancel order (Customer, owner only)
router.put("/:id/cancel", auth, authorize("Customer"), cancelOrder);

// Update order status (Admin only)
router.put("/:id/status", auth, authorize("Admin"), updateOrderStatus);

module.exports = router;
