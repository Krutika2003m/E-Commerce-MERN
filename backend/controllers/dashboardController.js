const User = require("../models/userModel");
const Brand = require("../models/brandModel");
const Category = require("../models/categoryModel");
const Product = require("../models/productModel");
const Order = require("../models/orderModel");

// ==========================================
// ADMIN DASHBOARD STATISTICS
// ==========================================

const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalCustomers,
      totalVendors,
      totalBrands,
      totalCategories,
      totalProducts,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
      recentOrders,
      salesAgg,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "Customer" }),
      User.countDocuments({ role: "Vendor" }),
      Brand.countDocuments(),
      Category.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({
        orderStatus: { $in: ["Pending", "Confirmed", "Processing", "Shipped"] },
      }),
      Order.countDocuments({ orderStatus: "Delivered" }),
      Order.countDocuments({ orderStatus: "Cancelled" }),
      Order.find().sort({ createdAt: -1 }).limit(5).populate("userId", "name email"),
      Order.aggregate([
        { $match: { orderStatus: { $ne: "Cancelled" } } },
        { $group: { _id: null, totalSales: { $sum: "$totalAmount" } } },
      ]),
    ]);

    const totalSales = salesAgg[0]?.totalSales || 0;

    return res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalCustomers,
        totalVendors,
        totalBrands,
        totalCategories,
        totalProducts,
        totalOrders,
        pendingOrders,
        deliveredOrders,
        cancelledOrders,
        totalSales,
        recentOrders,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// VENDOR DASHBOARD STATISTICS
// ==========================================

const getVendorStats = async (req, res) => {
  try {
    const vendorId = req.user._id;

    const [totalProducts, activeProducts, outOfStockProducts, orders] =
      await Promise.all([
        Product.countDocuments({ vendorId }),
        Product.countDocuments({ vendorId, isAvailable: true }),
        Product.countDocuments({ vendorId, isAvailable: false }),
        Order.find({ "orderItems.vendorId": vendorId }),
      ]);

    let totalProductsSold = 0;
    let vendorRevenue = 0;
    let totalVendorOrders = 0;

    orders.forEach((order) => {
      const vendorItems = order.orderItems.filter(
        (item) => item.vendorId.toString() === vendorId.toString()
      );

      if (vendorItems.length > 0 && order.orderStatus !== "Cancelled") {
        totalVendorOrders += 1;
      }

      vendorItems.forEach((item) => {
        if (order.orderStatus !== "Cancelled") {
          totalProductsSold += item.quantity;
          vendorRevenue += item.price * item.quantity;
        }
      });
    });

    const recentOrders = orders
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 5)
      .map((order) => ({
        _id: order._id,
        orderStatus: order.orderStatus,
        createdAt: order.createdAt,
        items: order.orderItems.filter(
          (item) => item.vendorId.toString() === vendorId.toString()
        ),
      }));

    return res.status(200).json({
      success: true,
      data: {
        totalProducts,
        activeProducts,
        outOfStockProducts,
        totalProductsSold,
        totalVendorOrders,
        vendorRevenue,
        recentOrders,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAdminStats,
  getVendorStats,
};
