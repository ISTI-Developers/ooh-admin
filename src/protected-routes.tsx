
import { Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./providers/auth";
import SidebarLayout from "./layout/sidebar-layout";
import { useEffect } from "react";

export default function ProtectedLayout() {
    const { isAuthenticated, isLoading, user } = useAuth();
    const location = useLocation();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            const loginUrl = new URL(
                "/v2/login",
                import.meta.env.VITE_MAIN
            );

            loginUrl.searchParams.set(
                "redirect",
                window.location.origin + location.pathname
            );

            window.location.replace(loginUrl.toString());
        }
        if (!isLoading && !user?.admin) {
            window.location.replace(`${import.meta.env.VITE_MAIN}/v2/`)
        }
    }, [isAuthenticated, isLoading, location.pathname, user?.admin]);

    if (isLoading || !isAuthenticated || !user?.admin) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <SidebarLayout>
            <Outlet />
        </SidebarLayout>
    );
}
