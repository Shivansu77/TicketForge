import { jwtDecode } from "jwt-decode";

export type Role = "USER" | "ORGANIZER" | "ADMIN";

export type AuthUser = {
  role: Role;
  exp: number;
};

export function getCurrentUser(): AuthUser | null {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const user = jwtDecode<AuthUser>(token);
    const roles: Role[] = ["USER", "ORGANIZER", "ADMIN"];

    if (!roles.includes(user.role) || !user.exp || user.exp * 1000 <= Date.now()) {
      localStorage.removeItem("token");
      return null;
    }

    return user;
  } catch {
    localStorage.removeItem("token");
    return null;
  }
}

export function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login";
}

export function getHomePath() {
  return getCurrentUser() ? "/dashboard" : "/login";
}
