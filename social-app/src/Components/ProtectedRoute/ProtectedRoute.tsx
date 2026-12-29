import { Navigate, Outlet } from "react-router";

// Wraps the pages that need login. No token => go to the login page.
export default function ProtectedRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
