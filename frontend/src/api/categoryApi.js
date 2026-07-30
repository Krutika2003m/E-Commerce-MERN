import axiosInstance from "./axiosInstance";

export const getAllCategories = async () => {
  const response = await axiosInstance.get("/categories");
  return response.data;
};

export const getCategoryById = async (id) => {
  const response = await axiosInstance.get(`/categories/${id}`);
  return response.data;
};

export const createCategory = async (formData) => {
  const response = await axiosInstance.post(
    "/categories",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const updateCategory = async (id, formData) => {
  const response = await axiosInstance.put(
    `/categories/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await axiosInstance.delete(
    `/categories/${id}`
  );

  return response.data;
};