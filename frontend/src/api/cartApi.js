import axiosInstance from "./axiosInstance";

export const addToCart = async (cartData) => {
  const response = await axiosInstance.post("/cart", cartData);
  return response.data;
};

export const getMyCart = async () => {
  const response = await axiosInstance.get("/cart");
  return response.data;
};

export const updateCartQuantity = async (cartData) => {
  const response = await axiosInstance.put("/cart", cartData);
  return response.data;
};

export const removeCartItem = async (productId) => {
  const response = await axiosInstance.delete(`/cart/${productId}`);
  return response.data;
};

export const clearCart = async () => {
  const response = await axiosInstance.delete("/cart");
  return response.data;
};