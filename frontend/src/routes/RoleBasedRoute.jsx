import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import Loader from "../components/Loader";

function RoleBasedRoute({ role, roles }) {
  const { user, token, loading } = useSelector((state) => state.auth);

  const allowedRoles = roles || (role ? [role] : []);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Token exists but profile is still being fetched on app load
  if (!user && loading) {
    return <Loader />;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default RoleBasedRoute;
