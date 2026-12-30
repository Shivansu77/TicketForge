import { Navigate, Outlet } from "react-router";
import { getCurrentUser, type Role } from "../utils/auth";

type Props = {
  allowedRoles?: Role[];
};

export default function ProtectedRoute({ allowedRoles }: Props) {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const canAccess =
    !allowedRoles ||
    allowedRoles.includes(user.role) ||
    (user.role === "ADMIN" && allowedRoles.includes("USER"));

  if (!canAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
