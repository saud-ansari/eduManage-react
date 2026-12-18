import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Loader from "../components/common/Loader";

function ProtectedRoute({ allowedRoles }) {
  const { user, status, retrySession } = useAuth();

  // Wait until authentication is checked
  if (status === "checking") {
    return <Loader message="Checking authentication..." />;
  }

  // Server or network temporarily unavailable
  if (status === "error") {
    return (
      <div className="container py-5 text-center">
        <h4>Unable to verify your session</h4>

        <p className="text-muted">
          Please check your connection and try again.
        </p>

        <button className="btn btn-primary" onClick={retrySession}>
          Retry
        </button>
      </div>
    );
  }

  // User is not authenticated
  if (status !== "authenticated" || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check permitted roles
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
