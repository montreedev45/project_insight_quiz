import { Navigate, Outlet } from "react-router-dom";
import type { RequireRoleProps } from "../types/auth.types";
import { useAuthStore } from "../stores/auth.store";

export function RequireRole({ allowedRoles }: RequireRoleProps) {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    const fallbackPath = user.role === "TEACHER" ? "/teacher" : "/student";
    return <Navigate to={fallbackPath} replace />;
  }

  return <Outlet />;
}