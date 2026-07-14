import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, storageKey, loginPath }) {
  const data = localStorage.getItem(storageKey);

  return data ? children : <Navigate to={loginPath} replace />;
}

export default ProtectedRoute;