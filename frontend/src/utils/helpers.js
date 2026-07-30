export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Build a full URL for an uploaded image filename returned by the backend
export const getImageUrl = (filename) => {
  if (!filename) return "/placeholder.svg";
  if (filename.startsWith("http")) return filename;
  const base = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(
    "/api",
    ""
  );
  return `${base}/uploads/${filename}`;
};

export const statusVariant = (status) => {
  const map = {
    Pending: "secondary",
    Confirmed: "info",
    Processing: "primary",
    Shipped: "warning",
    Delivered: "success",
    Cancelled: "danger",
  };
  return map[status] || "secondary";
};
