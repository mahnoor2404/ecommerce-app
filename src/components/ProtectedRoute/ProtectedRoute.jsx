import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx"; // Correct relative path

const ProtectedRoute = ({ children, admin }) => {
  const { currentUser } = useAuth(); // Use the hook from AuthContext

  if (!currentUser) {
    return <Navigate to="/signin" />;
  }

  // Check if admin access is required
  if (admin && currentUser.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
