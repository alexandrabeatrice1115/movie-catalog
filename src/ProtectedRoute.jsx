import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("user");

  if (!isAuthenticated) {
    alert("Kamu harus login dulu untuk mengakses halaman ini!");
    return <Navigate to="/login" replace />;
  }

  return children;
}