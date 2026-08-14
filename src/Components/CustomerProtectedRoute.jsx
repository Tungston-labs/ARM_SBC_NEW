import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import React from "react";
export default function CustomerProtectedRoute() {
  const accessToken = useSelector((state) => state.auth.accessToken);
  const location = useLocation();

  if (!accessToken) {
    return <Navigate to="/customer-login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
