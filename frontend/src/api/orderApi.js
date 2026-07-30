import axiosInstance from "./axiosInstance";

export const placeOrder = async (orderData) => {
  const response = await axiosInstance.post("/orders", orderData);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await axiosInstance.get("/orders/my-orders");
  return response.data;
};

export const getOrderById = async (id) => {
  const response = await axiosInstance.get(`/orders/${id}`);
  return response.data;
};

export const cancelOrder = async (id) => {
  const response = await axiosInstance.put(`/orders/${id}/cancel`);
  return response.data;
};

// Admin only
export const getAllOrders = async (params = {}) => {
  const response = await axiosInstance.get("/orders", { params });
  return response.data;
};

export const updateOrderStatus = async (id, orderStatus) => {
  const response = await axiosInstance.put(`/orders/${id}/status`, {
    orderStatus,
  });
  return response.data;
};

// Vendor only
export const getVendorOrders = async () => {
  const response = await axiosInstance.get("/orders/vendor-orders");
  return response.data;
};
