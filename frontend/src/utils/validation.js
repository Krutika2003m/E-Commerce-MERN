export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidContactNo = (contactNo) => /^[0-9]{10}$/.test(contactNo);

export const isValidPassword = (password) => (password || "").length >= 6;
