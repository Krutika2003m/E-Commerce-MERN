const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create upload directory if it doesn't exist
const createFolder = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = "uploads/others";

    // Brand Logo
    if (file.fieldname === "brandLogo") {
      uploadPath = "uploads/brands";
    }

    // Category Image
    else if (file.fieldname === "categoryImage") {
      uploadPath = "uploads/categories";
    }

    // Product Main Image
    if (file.fieldname === "mainImage") {
      uploadPath = "uploads/products";
    }

    // Product Images
    else if (file.fieldname === "productImages") {
      uploadPath = "uploads/products";
    }

    // User Profile Image
    else if (file.fieldname === "profileImage") {
      uploadPath = "uploads/users";
    }

    createFolder(uploadPath);

    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName + path.extname(file.originalname)
    );
  },
});

// Allow only image files
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpg|jpeg|png|webp/;

  const isValidExt = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const isValidMime = allowedTypes.test(file.mimetype);

  if (isValidExt && isValidMime) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, JPEG, PNG and WEBP images are allowed."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

module.exports = upload;