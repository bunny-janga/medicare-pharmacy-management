import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  let user = null;
  try {
    const saved = localStorage.getItem("user");
    user = saved ? JSON.parse(saved) : null;
  } catch {
    user = null;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;
