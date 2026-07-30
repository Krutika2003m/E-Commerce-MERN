const Order = require("../models/orderModel");
const Cart = require("../models/cartModel");
const Product = require("../models/productModel");
const {
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
} = require("../utils/sendEmail");

// ==========================================
// PLACE ORDER
// ==========================================

const placeOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    if (!shippingAddress || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: "Shipping address and payment method are required.",
      });
    }

    const cart = await Cart.findOne({
      userId: req.user._id,
    }).populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty.",
      });
    }

    let orderItems = [];
    let subtotal = 0;

    for (const item of cart.items) {
      const product = await Product.findById(item.productId._id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      if (product.quantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Only ${product.quantity} ${product.name} items are available.`,
        });
      }

      const discountAmount = (product.price * product.discount) / 100;
      const finalPrice = product.price - discountAmount;

      subtotal += finalPrice * item.quantity;

      orderItems.push({
        productId: product._id,
        vendorId: product.vendorId,
        productName: product.name,
        productImage: product.mainImage,
        price: product.price,
        quantity: item.quantity,
      });

      product.quantity -= item.quantity;

      if (product.quantity === 0) {
        product.isAvailable = false;
      }

      await product.save();
    }

    const shippingCharge = subtotal >= 1000 ? 0 : 100;
    const totalAmount = subtotal + shippingCharge;

    const order = await Order.create({
      userId: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingCharge,
      totalAmount,
    });

    cart.items = [];
    await cart.save();

    sendOrderConfirmationEmail(req.user, order);

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET LOGGED-IN USER'S ORDERS
// ==========================================

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ORDER BY ID
// ==========================================

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const isOwner = order.userId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "Admin";
    const isVendorOnOrder =
      req.user.role === "Vendor" &&
      order.orderItems.some(
        (item) => item.vendorId.toString() === req.user._id.toString()
      );

    if (!isOwner && !isAdmin && !isVendorOnOrder) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this order.",
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// CANCEL ORDER (Customer, only eligible orders)
// ==========================================

const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    if (order.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only cancel your own orders.",
      });
    }

    if (["Delivered", "Cancelled"].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled once it is ${order.orderStatus}.`,
      });
    }

    for (const item of order.orderItems) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { quantity: item.quantity },
        isAvailable: true,
      });
    }

    order.orderStatus = "Cancelled";
    await order.save();

    sendOrderStatusEmail(req.user, order);

    return res.status(200).json({
      success: true,
      message: "Order cancelled successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ALL ORDERS (Admin only)
// ==========================================

const getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (status) filter.orderStatus = status;

    const skip = (page - 1) * limit;

    const totalOrders = await Order.countDocuments(filter);

    const orders = await Order.find(filter)
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    return res.status(200).json({
      success: true,
      totalOrders,
      currentPage: Number(page),
      totalPages: Math.ceil(totalOrders / limit),
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE ORDER STATUS (Admin only)
// ==========================================

const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const validStatuses = [
      "Pending",
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status.",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    if (order.orderStatus === "Delivered") {
      return res.status(400).json({
        success: false,
        message: "Delivered orders cannot be updated further.",
      });
    }

    order.orderStatus = orderStatus;
    await order.save();

    const User = require("../models/userModel");
    const orderOwner = await User.findById(order.userId);
    if (orderOwner) sendOrderStatusEmail(orderOwner, order);

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET VENDOR ORDERS (Vendor only)
// ==========================================

const getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      "orderItems.vendorId": req.user._id,
    }).sort({ createdAt: -1 });

    const vendorOrders = orders.map((order) => ({
      _id: order._id,
      orderStatus: order.orderStatus,
      paymentStatus: order.paymentStatus,
      createdAt: order.createdAt,
      items: order.orderItems.filter(
        (item) => item.vendorId.toString() === req.user._id.toString()
      ),
    }));

    return res.status(200).json({
      success: true,
      count: vendorOrders.length,
      data: vendorOrders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  getVendorOrders,
};
