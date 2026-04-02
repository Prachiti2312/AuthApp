import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import Home from "../pages/Home";

/**
 * ProtectedRoute — Wraps any route that requires authentication.
 * If the user is not logged in (no localStorage entry), redirect to /login.
 */
function ProtectedRoute({ children }) {
  const user = localStorage.getItem("authUser");
  return user ? children : <Navigate to="/login" replace />;
}

/**
 * AppRoutes — Defines all application routes.
 * Public: /login, /register, /forgot-password
 * Protected: /home (requires login)
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Default route → redirect to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected route */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      {/* Catch-all → redirect to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;