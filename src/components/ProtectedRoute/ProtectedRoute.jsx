import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

// allowedRoles: الـ roles المسموح لها تدخل الصفحة، مثلاً ["admin"]
function ProtectedRoute({ allowedRoles, children }) {
  const { currentUser, role } = useContext(AuthContext);

  // مش مسجل دخول: يروح لصفحة Login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // مسجل بس الـ role بتاعه مش مسموح: يرجع للرئيسية
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;