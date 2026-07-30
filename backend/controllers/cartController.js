const Cart = require("../models/cartModel");
const Product = require("../models/productModel");

// ==========================
// Add To Cart
// ==========================
// ==========================
// Add To Cart
// ==========================
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Validate Input
    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Product ID and Quantity are required.",
      });
    }

    if (Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1.",
      });
    }

    // Check Product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    // Check Product Availability
    if (!product.isAvailable) {
      return res.status(400).json({
        success: false,
        message: "This product is currently unavailable.",
      });
    }

    // Check Stock
    if (Number(quantity) > product.quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.quantity} items are available in stock.`,
      });
    }

    // Find Cart
    let cart = await Cart.findOne({
      userId: req.user._id,
    });

    // Create New Cart
    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        items: [],
      });
    }

    // Check Existing Product
    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
      const newQuantity =
        cart.items[itemIndex].quantity + Number(quantity);

      if (newQuantity > product.quantity) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.quantity} items are available in stock.`,
        });
      }

      cart.items[itemIndex].quantity = newQuantity;
    } else {
      cart.items.push({
        productId,
        quantity: Number(quantity),
      });
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate({
      path: "items.productId",
      select: "name price discount mainImage quantity",
    });

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully.",
      totalItems: updatedCart.items.length,
      data: updatedCart,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================
// Get My Cart
// ==========================
const getMyCart = async (req, res) => {

  try {

    const cart = await Cart.findOne({
      userId: req.user._id,
    }).populate({
      path: "items.productId",
      populate: [
        {
          path: "brandId",
          select: "brandName",
        },
        {
          path: "categoryId",
          select: "categoryName",
        },
      ],
    });

    if (!cart || cart.items.length === 0) {
      return res.status(200).json({
        success: true,
        data: {
          items: [],
          totalProducts: 0,
          totalQuantity: 0,
          subtotal: 0,
          totalDiscount: 0,
          finalAmount: 0,
        },
      });
    }

    let subtotal = 0;
    let totalDiscount = 0;
    let totalQuantity = 0;

    const items = cart.items.map((item) => {
      const product = item.productId;
      const itemDiscount = (product.price * product.discount * item.quantity) / 100;
      const itemTotal = product.price * item.quantity - itemDiscount;

      subtotal += product.price * item.quantity;
      totalDiscount += itemDiscount;
      totalQuantity += item.quantity;

      return {
        product,
        quantity: item.quantity,
        itemTotal,
        itemDiscount,
      };
    });

    const finalAmount = subtotal - totalDiscount;

    res.status(200).json({
      success: true,
      data: {
        items,
        totalProducts: items.length,
        totalQuantity,
        subtotal,
        totalDiscount,
        finalAmount,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================
// Update Quantity
// ==========================
const updateCartQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({
      userId: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (i) => i.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (Number(quantity) > product.quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.quantity} items are available in stock.`,
      });
    }

    item.quantity = Number(quantity);

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      data: cart,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ==========================
// Remove Item
// ==========================
const removeCartItem = async (req, res) => {

  try {

    const { productId } = req.params;

    const cart = await Cart.findOne({
      userId: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Item removed",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ==========================
// Clear Cart
// ==========================
const clearCart = async (req, res) => {

  try {

    await Cart.findOneAndUpdate(
      { userId: req.user._id },
      { items: [] }
    );

    res.status(200).json({
      success: true,
      message: "Cart cleared",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  addToCart,
  getMyCart,
  updateCartQuantity,
  removeCartItem,
  clearCart,
};