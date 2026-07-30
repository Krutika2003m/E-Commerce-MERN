import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import Loader from "../components/Loader";

function ProtectedRoute() {
  const { token, user, loading } = useSelector((state) => state.auth);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user && loading) {
    return <Loader />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
