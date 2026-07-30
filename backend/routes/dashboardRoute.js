const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getAdminStats,
  getVendorStats,
} = require("../controllers/dashboardController");

router.get("/admin", auth, authorize("Admin"), getAdminStats);
router.get("/vendor", auth, authorize("Vendor"), getVendorStats);

module.exports = router;
