import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  let user = null;

  try {
    const rawUser = localStorage.getItem("user");
    user = rawUser ? JSON.parse(rawUser) : null;
  } catch {
    localStorage.removeItem("user");
    localStorage.removeItem("isLogin");
  }

  if (!user) {
    return <Navigate to="/LoginPage" replace />;
  }

  return children;
}

export default ProtectedRoute;
