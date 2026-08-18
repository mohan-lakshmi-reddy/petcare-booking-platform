import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = ({ children, staffOnly = false }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (staffOnly && user.role !== "staff") return <Navigate to="/" replace />;
  return children;
};

export default PrivateRoute;
