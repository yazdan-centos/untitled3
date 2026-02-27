// src/hooks/useAuth.js
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const useAuth = () => {
    const navigate = useNavigate();

    const getAuthData = useCallback(() => {
        try {
            const raw = sessionStorage.getItem("authData");
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }, []);

    const authData = getAuthData();

    const isAuthenticated = useMemo(() => {
        if (!authData) return false;
        const token = authData.access_token || authData.accessToken;
        if (!token) return false;

        // Decode JWT payload and check expiration
        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            const now = Math.floor(Date.now() / 1000);
            return payload.exp > now;
        } catch {
            return false;
        }
    }, [authData]);

    const user = useMemo(() => {
        if (!authData) return null;
        return {
            firstname: authData.firstname || authData.firstName || "",
            lastname: authData.lastname || authData.lastName || "",
            email: authData.email || "",
            roles: authData.roles || authData.role || [],
            fullName: `${authData.firstname || authData.firstName || ""} ${authData.lastname || authData.lastName || ""}`.trim(),
        };
    }, [authData]);

    const roles = useMemo(() => {
        if (!user) return [];
        // Normalize: could be array of strings or array of objects
        const rawRoles = user.roles;
        if (Array.isArray(rawRoles)) {
            return rawRoles.map((r) =>
                typeof r === "string" ? r.toUpperCase() : (r.name || r.authority || "").toUpperCase()
            );
        }
        if (typeof rawRoles === "string") {
            return [rawRoles.toUpperCase()];
        }
        return [];
    }, [user]);

    const hasRole = useCallback(
        (requiredRole) => {
            const normalizedRequired = requiredRole.toUpperCase().replace(/^ROLE_/, "");
            return roles.some((r) => r.replace(/^ROLE_/, "") === normalizedRequired);
        },
        [roles]
    );

    const hasAnyRole = useCallback(
        (requiredRoles) => requiredRoles.some((role) => hasRole(role)),
        [hasRole]
    );

    const getAccessToken = useCallback(() => {
        if (!authData) return null;
        return authData.access_token || authData.accessToken || null;
    }, [authData]);

    const logout = useCallback(() => {
        sessionStorage.removeItem("authData");
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        navigate("/login", { replace: true });
    }, [navigate]);

    return {
        isAuthenticated,
        user,
        roles,
        authData,
        hasRole,
        hasAnyRole,
        getAccessToken,
        logout,
    };
};

export default useAuth;
