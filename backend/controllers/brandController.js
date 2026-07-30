const Brand = require("../models/brandModel");

const createBrand = async (req, res) => {
  try {

    const { brandName, description } = req.body;

    if (!brandName) {
      return res.status(400).json({
        success: false,
        message: "Brand name is required",
      });
    }

    const existingBrand = await Brand.findOne({
      brandName: brandName.toUpperCase(),
    });

    if (existingBrand) {
      return res.status(400).json({
        success: false,
        message: "Brand already exists",
      });
    }

    const brand = await Brand.create({
      brandName,
      description,
      brandLogo: req.file ? req.file.filename : "",
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Brand created successfully",
      data: brand,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
const getAllBrands = async (req, res) => {

  try {

    const brands = await Brand.find()
      .populate("createdBy", "name email");

    res.status(200).json({
      success: true,
      total: brands.length,
      data: brands,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};
const getActiveBrands = async (req, res) => {
  try {
    const brands = await Brand.find({ isActive: true }).sort({ brandName: 1 });

    res.status(200).json({
      success: true,
      total: brands.length,
      data: brands,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getBrandById = async (req, res) => {

  try {

    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    res.status(200).json({
      success: true,
      data: brand,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};
const updateBrand = async (req, res) => {

  try {

    const { brandName, description, isActive } = req.body;

    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    brand.brandName = brandName || brand.brandName;
    brand.description = description || brand.description;

    if (typeof isActive !== "undefined") {
      brand.isActive = isActive;
    }

    if (req.file) {
      brand.brandLogo = req.file.filename;
    }

    await brand.save();

    res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      data: brand,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

const deleteBrand = async (req, res) => {

  try {

    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    await Brand.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Brand deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
    createBrand,
    getAllBrands,
    getActiveBrands,
    getBrandById,
    updateBrand,
    deleteBrand
};