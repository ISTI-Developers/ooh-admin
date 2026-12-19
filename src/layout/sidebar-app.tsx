import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"
import { isRoot } from "@/lib/utils"
import { ArrowUpRight, Building2Icon, KeyRoundIcon, LayoutDashboardIcon, ShieldCogIcon, SquareStopIcon, Users2Icon } from "lucide-react"
import type { ComponentProps } from "react"
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion"
import { useUserPermissions } from "@/hooks/use-roles";

const links = [
    {
        title: "Manage Platform",
        url: "#",
        items: [
            {
                title: "Dashboard",
                url: "/",
                icon: LayoutDashboardIcon,
                permissionKey: "view.dashboard"
            },
            {
                title: "Sites Management",
                url: "/sites",
                icon: SquareStopIcon,
                permissionKey: "view.sites"
            },
        ]
    },
    {
        title: "Manage System",
        url: "#",
        items: [
            {
                title: "Companies",
                url: "/companies",
                icon: Building2Icon,
                permissionKey: "view.companies"
            },
            {
                title: "Users",
                url: "/users",
                icon: Users2Icon,
                permissionKey: "view.users"
            },
            {
                title: "Roles & Accesses",
                url: "/roles",
                icon: ShieldCogIcon,
                permissionKey: "view.roles"
            },
            {
                title: "API Keys",
                url: "/api",
                icon: KeyRoundIcon,
                permissionKey: "view.api"
            },
        ]
    }
]

function SidebarApp({ ...props }: ComponentProps<typeof Sidebar>) {
    const { pathname } = useLocation();
    const { state } = useSidebar();
    const { permissions } = useUserPermissions();
    return (
        <Sidebar {...props} collapsible="icon">
            <SidebarHeader>

                <Link
                    to="/"
                    aria-label="SCMI Home"
                    className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring flex flex-col font-black mx-auto"
                >
                    <AnimatePresence mode="wait" initial={false}>
                        {state === "collapsed" ? (
                            <motion.div
                                key="collapsed"
                                className="flex flex-col"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 4 }}
                                transition={{ duration: 0.15 }}
                            >
                                <span className="text-base leading-none tracking-tighter text-white uppercase">
                                    ooh
                                </span>
                                <span className="text-xs leading-none -tracking-widest text-main uppercase font-heading">
                                    admin
                                </span>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="expanded"
                                className="flex flex-col"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.15 }}
                            >
                                <span className="text-xl leading-none tracking-tighter text-white uppercase">
                                    ooh incites
                                </span>
                                <span className="text-xs leading-none tracking-widest text-main uppercase font-heading">
                                    ADMIN CONSOLE
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                {links.map(item => {
                    const hasPermission = item.items.some(page => permissions.includes(page.permissionKey) || page.title === "Dashboard");
                    return hasPermission && <SidebarGroup key={item.title}>
                        <SidebarGroupLabel className="font-semibold">{item.title}</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {item.items.map(item => {
                                    const hasPermission = item.title === "Dashboard" ? true : permissions.includes(item.permissionKey)
                                    const isActive = isRoot(item.url) ? isRoot(pathname) : pathname.includes(item.url)
                                    return hasPermission && <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild tooltip={item.title} className="transition-all data-[active=true]:bg-main data-[active=true]:font-bold rounded font-semibold" isActive={isActive}>
                                            <Link to={item.url}>
                                                <item.icon />
                                                {item.title}
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                })}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                })}
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenuButton asChild>
                    <Link to={`${import.meta.env.VITE_MAIN}/v2/`} className="font-semibold flex justify-between items-center leading-none">
                        OOH Incites Platform
                        <ArrowUpRight />
                    </Link>
                </SidebarMenuButton>
            </SidebarFooter>
        </Sidebar>
    )
}

export default SidebarApp