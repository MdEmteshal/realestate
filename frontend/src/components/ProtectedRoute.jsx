// components/ProtectedRoute.jsx
// This component "guards" a page.
// - If not logged in -> send to the login page
// - If the role doesn't match (e.g. a buyer opening a broker-only page) -> send home

import { Navigate } from "react-router-dom";
import useAuth from "../customHooks/useAuth";

export default function ProtectedRoute({ children, role }) {
  const { isLoggedIn, user } = useAuth();

  // Not logged in
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // A role is required but doesn't match
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // All good - show the page
  return children;
}
