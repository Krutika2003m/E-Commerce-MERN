import axiosInstance from "./axiosInstance";

// Register User
export const registerUser = async (userData) => {
  const response = await axiosInstance.post("/auth/register", userData);
  return response.data;
};

// Login User
export const loginUser = async (userData) => {
  const response = await axiosInstance.post("/auth/login", userData);
  return response.data;
};

// Get Logged-in User Profile
export const getProfile = async () => {
  const response = await axiosInstance.get("/auth/profile");
  return response.data;
};

// Logout
export const logoutUser = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

// Update profile
export const updateProfile = async (userData) => {
  const response = await axiosInstance.put("/auth/update-profile", userData);
  return response.data;
};

// Change password
export const changePassword = async (passwordData) => {
  const response = await axiosInstance.put(
    "/auth/change-password",
    passwordData
  );
  return response.data;
};

// Forgot password
export const forgotPassword = async (email) => {
  const response = await axiosInstance.post("/auth/forgot-password", {
    email,
  });
  return response.data;
};

// Reset password
export const resetPassword = async (token, newPassword) => {
  const response = await axiosInstance.post(
    `/auth/reset-password/${token}`,
    { newPassword }
  );
  return response.data;
};