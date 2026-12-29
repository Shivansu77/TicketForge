import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { jwtDecode } from "jwt-decode";

export type Role = "USER" | "ORGANIZER" | "ADMIN";

type TokenPayload = {
  role: Role;
  exp: number;
};

type Props = {
  children: ReactNode;
  allowedRoles?: Role[];
};

function getUser(): TokenPayload | null {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const user = jwtDecode<TokenPayload>(token);

    if (!user.role || !user.exp || user.exp * 1000 <= Date.now()) {
      localStorage.removeItem("token");
      return null;
    }

    return user;
  } catch {
    localStorage.removeItem("token");
    return null;
  }
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
