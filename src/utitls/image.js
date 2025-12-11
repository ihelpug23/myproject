export const getImageUrl = (file) => {
  if (!file) return "/default-avatar.png";

  if (file.startsWith("/uploads")) {
    return `http://localhost:5000${file}`;
  }

  return `http://localhost:5000/uploads/${file}`;
};
