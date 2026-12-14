import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { isInstitutionalEmail } from "@/lib/validators";

export function ProtectedRoute({ children }) {
  const { user, loading, isAuthorizedCampusUser } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm font-medium text-slate-600">
          Verifying institutional session...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!isInstitutionalEmail(user.email) || !user.emailVerified) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location.pathname,
          verificationNotice: !user.emailVerified
            ? "Please verify your institutional email address before accessing your workspace."
            : "Only verified .ac.bd institutional email addresses are permitted.",
        }}
        replace
      />
    );
  }

  if (!isAuthorizedCampusUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
