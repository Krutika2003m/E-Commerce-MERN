const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  createVendor,
  createAdmin,
  getAllUsers,
  getUserById,
  updateUser,
  updateUserRole,
  updateUserStatus,
  uploadProfileImage,
  deleteUser,
} = require("../controllers/userController");

router.post("/create-vendor", auth, authorize("Admin"), createVendor);

router.post("/create-admin", auth, authorize("Admin"), createAdmin);

router.get("/get-all-users", auth, authorize("Admin"), getAllUsers);

router.put(
  "/upload-profile-image",
  auth,
  upload.single("profileImage"),
  uploadProfileImage
);

router.get("/:id", auth, authorize("Admin"), getUserById);

router.put("/update/:id", auth, authorize("Admin"), updateUser);

router.put("/update-role/:id", auth, authorize("Admin"), updateUserRole);

router.patch("/status/:id", auth, authorize("Admin"), updateUserStatus);

router.delete("/delete/:id", auth, authorize("Admin"), deleteUser);

module.exports = router;
