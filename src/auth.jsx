// src/auth.js
export const currentUser = {
  name: "Deepthi",
  role: "admin", // or 'user'
};

export const isAdmin = () => currentUser.role === "admin";
