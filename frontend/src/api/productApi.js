import axiosInstance from "./axiosInstance";

// Get all products (supports query params: search, brandId, categoryId,
// minPrice, maxPrice, isAvailable, isFeatured, sort, page, limit)
export const getAllProducts = async (params = {}) => {
  const response = await axiosInstance.get("/products", { params });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axiosInstance.get(`/products/${id}`);
  return response.data;
};

export const getFeaturedProducts = async () => {
  const response = await axiosInstance.get("/products/featured");
  return response.data;
};

export const getLatestProducts = async () => {
  const response = await axiosInstance.get("/products/latest");
  return response.data;
};

export const getTopRatedProducts = async () => {
  const response = await axiosInstance.get("/products/top-rated");
  return response.data;
};

export const getMyProducts = async () => {
  const response = await axiosInstance.get("/products/my-products");
  return response.data;
};

export const getProductsByCategory = async (categoryId) => {
  const response = await axiosInstance.get(`/products/category/${categoryId}`);
  return response.data;
};

export const getProductsByBrand = async (brandId) => {
  const response = await axiosInstance.get(`/products/brand/${brandId}`);
  return response.data;
};

export const createProduct = async (formData) => {
  const response = await axiosInstance.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const updateProduct = async (id, formData) => {
  const response = await axiosInstance.put(`/products/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axiosInstance.delete(`/products/${id}`);
  return response.data;
};
