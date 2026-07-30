import axiosInstance from "./axiosInstance";

export const uploadProfileImage = async (formData) => {
  const response = await axiosInstance.put(
    "/users/upload-profile-image",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data;
};

export const createVendor = async (userData) => {
  const response = await axiosInstance.post(
    "/users/create-vendor",
    userData
  );
  return response.data;
};

export const createAdmin = async (userData) => {
  const response = await axiosInstance.post(
    "/users/create-admin",
    userData
  );
  return response.data;
};

export const getAllUsers = async () => {
  const response = await axiosInstance.get(
    "/users/get-all-users"
  );
  return response.data;
};

export const getUserById = async (id) => {
  const response = await axiosInstance.get(`/users/${id}`);
  return response.data;
};

export const updateUser = async (id, userData) => {
  const response = await axiosInstance.put(
    `/users/update/${id}`,
    userData
  );
  return response.data;
};

export const updateUserStatus = async (id, status) => {
  const response = await axiosInstance.patch(
    `/users/status/${id}`,
    status
  );
  return response.data;
};

export const updateUserRole = async (id, role) => {
  const response = await axiosInstance.put(`/users/update-role/${id}`, {
    role,
  });
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axiosInstance.delete(
    `/users/delete/${id}`
  );
  return response.data;
};