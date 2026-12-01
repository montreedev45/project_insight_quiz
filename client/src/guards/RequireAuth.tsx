import { useState, useEffect } from "react";
import { Outlet, useLocation, Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/auth.store";
import { checkAuthApi } from "../api/auth.api";

export function RequireAuth() {
    const location = useLocation()
    const token = useAuthStore((state) => state.token)
    const user = useAuthStore((state) => state.user);
    const setAuth = useAuthStore((state) => state.setAuth);
    const logout = useAuthStore((state) => state.logout);

    const [isChecking, setIsChecking] = useState<boolean>(Boolean(token && !user));


    useEffect(() => {
        if (!token) {
            setIsChecking(false);
            return;
        }

        if (user) {
            setIsChecking(false);
            return;
        }

        let isMounted = true;
        setIsChecking(true);

        checkAuthApi()
            .then(({ token: nextToken, user: nextUser }) => {
                if (!isMounted) return;
                setAuth({ token: nextToken || token, user: nextUser });
            })
            .catch(() => {
                if (!isMounted) return;
                logout();
            })
            .finally(() => {
                if (isMounted) {
                    setIsChecking(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [token, user, setAuth, logout]);

    if (!token) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }

    if (isChecking) {
        return <div className="bg-gray-100 flex items-center justify-center text-lg font-semibold h-screen text-primary">Verifying identity...</div>;
    }
    return <Outlet />
}