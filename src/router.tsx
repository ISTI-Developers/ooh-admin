import { createBrowserRouter, Outlet } from "react-router-dom";
import { AuthProvider } from "./providers/auth";
import ProtectedLayout from "./protected-routes";
import { lazy, Suspense } from "react";
import ScreenLoader from "./components/screen-loader";

const Dashboard = lazy(() => import("@/views/dashboard"))
const Sites = lazy(() => import("@/views/sites"))
const SitesAdd = lazy(() => import("@/views/sites-add"))
const SitesBatch = lazy(() => import("@/views/sites-batch"))
const SiteItem = lazy(() => import("@/views/sites-item"))
const API = lazy(() => import("@/views/api"))
const Companies = lazy(() => import("@/views/companies"))
const Users = lazy(() => import("@/views/users"))
const Roles = lazy(() => import("@/views/roles"))


export const router = createBrowserRouter([
    {
        element: <AuthProvider>
            <Outlet />
        </AuthProvider>,
        children: [
            {
                element: <Suspense fallback={<ScreenLoader isProcessing processingMessage="Loading pages" />}>
                    <ProtectedLayout />
                </Suspense>,
                children: [
                    {
                        path: "/",
                        element: <Dashboard />
                    },
                    {
                        path: "/sites",
                        element: <Sites />,
                    },
                    {
                        path: "/sites/add",
                        element: <SitesAdd />,
                    },
                    {
                        path: "/sites/batch",
                        element: <SitesBatch />,
                    },
                    {
                        path: "/sites/:id",
                        element: <SiteItem />,
                    },
                    {
                        path: "/sites/:id/edit",
                        element: <SitesAdd />,
                    },
                    {
                        path: "/companies",
                        element: <Companies />
                    },
                    {
                        path: "/users",
                        element: <Users />
                    },
                    {
                        path: "/roles",
                        element: <Roles />
                    },
                    {
                        path: "/api",
                        element: <API />
                    },

                ]
            }
        ]
    }
], {
    basename: "/v2/"
})