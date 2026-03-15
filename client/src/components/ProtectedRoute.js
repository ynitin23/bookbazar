import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly, userOnly }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <Navigate to="/" replace />;

  // ⭐ Admin only pages
  if (adminOnly && user.role !== "admin")
    return <Navigate to="/home" replace />;

  // ⭐ User only pages
  if (userOnly && user.role === "admin")
    return <Navigate to="/admin" replace />;

  return children;
}