import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Spinner from "./Spinner.jsx";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading)
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Spinner />
      </div>
    );

  if (!user)
    return <Navigate to="/login" state={{ from: location }} replace />;

  if (role && user.role !== role)
    return <Navigate to="/dashboard" replace />;

  return children;
}
