import axiosInstance from "./axiosInstance";

export const addReview = async (productId, reviewData) => {
  const response = await axiosInstance.post(
    `/products/${productId}/reviews`,
    reviewData
  );
  return response.data;
};

export const getReviews = async (productId) => {
  const response = await axiosInstance.get(`/products/${productId}/reviews`);
  return response.data;
};

export const updateReview = async (productId, reviewId, reviewData) => {
  const response = await axiosInstance.put(
    `/products/${productId}/reviews/${reviewId}`,
    reviewData
  );
  return response.data;
};

export const deleteReview = async (productId, reviewId) => {
  const response = await axiosInstance.delete(
    `/products/${productId}/reviews/${reviewId}`
  );
  return response.data;
};
