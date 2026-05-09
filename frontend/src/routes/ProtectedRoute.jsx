import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isBootstrapping } = useAuth();

  if (isBootstrapping) {
    return <div className="grid min-h-screen place-items-center text-slate-500">Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
