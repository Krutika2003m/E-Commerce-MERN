const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {

createBrand,
getAllBrands,
getActiveBrands,
getBrandById,
updateBrand,
deleteBrand

} = require("../controllers/brandController");

router.post( "/",auth, authorize("Admin"), upload.single("brandLogo"),  createBrand);

router.get("/", getAllBrands);

router.get("/active", getActiveBrands);

router.get("/:id", getBrandById);

router.put( "/:id",  auth, authorize("Admin"),  upload.single("brandLogo"),  updateBrand);

router.delete( "/:id",  auth,  authorize("Admin"),   deleteBrand);

module.exports = router;