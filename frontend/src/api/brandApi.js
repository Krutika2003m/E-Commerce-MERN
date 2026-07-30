import axiosInstance from "./axiosInstance";

export const getAllBrands = async () => {
  const response = await axiosInstance.get("/brands");
  return response.data;
};

export const getBrandById = async (id) => {
  const response = await axiosInstance.get(`/brands/${id}`);
  return response.data;
};

export const createBrand = async (formData) => {
  const response = await axiosInstance.post(
    "/brands",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const updateBrand = async (id, formData) => {
  const response = await axiosInstance.put(
    `/brands/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const deleteBrand = async (id) => {
  const response = await axiosInstance.delete(`/brands/${id}`);
  return response.data;
};