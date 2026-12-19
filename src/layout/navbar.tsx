import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { logout } from "@/lib/functions/auth"
import { useAuth } from "@/providers/auth"
import { useQueryClient } from "@tanstack/react-query"
import { BellIcon, LogOutIcon, SidebarIcon, UserCog2 } from "lucide-react"
import React from "react"
import { Link, useLocation } from "react-router-dom"

function Navbar() {
    return (
        <header className="bg-background font-heading">
            <nav className='border-b shadow p-3 px-6 flex items-center justify-between gap-2'>
                <SidebarTrigger>
                    <SidebarIcon />
                </SidebarTrigger>
                <section>
                    <NavbarBreadCrumb />
                </section>
                <section className="ml-auto">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="ghost" size="icon-lg">
                                <BellIcon />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent aria-describedby={undefined} align="end">
                            <PopoverHeader>
                                <PopoverTitle className="text-xs font-semibold">Notifications</PopoverTitle>
                            </PopoverHeader>
                        </PopoverContent>
                    </Popover>
                </section>
                <UserDropdown />
            </nav>
        </header>
    )
}

const NavbarBreadCrumb = () => {
    const location = useLocation();

    const segments = location.pathname
        .split("/")
        .filter(Boolean);

    return (
        <Breadcrumb>
            <BreadcrumbList>
                {segments.length === 0 ? (
                    <BreadcrumbItem>
                        <BreadcrumbPage>
                            Dashboard
                        </BreadcrumbPage>
                    </BreadcrumbItem>
                ) : (
                    segments.map((segment, index) => {
                        const href =
                            "/" +
                            segments.slice(0, index + 1).join("/");

                        const label = segment
                            .replace(/-/g, " ")
                            .replace(/\b\w/g, (char) =>
                                char.toUpperCase()
                            );

                        const isLast = index === segments.length - 1;

                        return (
                            <React.Fragment key={href}>
                                {index > 0 && <BreadcrumbSeparator />}

                                <BreadcrumbItem>
                                    {isLast ? (
                                        <BreadcrumbPage>
                                            {label}
                                        </BreadcrumbPage>
                                    ) : (
                                        <BreadcrumbLink asChild>
                                            <Link to={href}>
                                                {label}
                                            </Link>
                                        </BreadcrumbLink>
                                    )}
                                </BreadcrumbItem>
                            </React.Fragment>
                        );
                    })
                )}
            </BreadcrumbList>
        </Breadcrumb>
    );
};
const UserDropdown = () => {
    const queryClient = useQueryClient();
    const { user, isLoading } = useAuth();

    const handleLogout = async () => {
        queryClient.clear();
        await logout();
    }
    if (isLoading || !user) return <>Loader</>;
    return <DropdownMenu modal={false}>
        <DropdownMenuTrigger>
            <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarFallback>{`${user.first_name.charAt(0)}${user.last_name.charAt(0)}`}</AvatarFallback>
                </Avatar>
            </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="end" className="w-full">
            <div className="flex items-center gap-4 p-2">
                <Avatar>
                    <AvatarFallback>{`${user.first_name.charAt(0)}${user.last_name.charAt(0)}`}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-sm leading-tight">
                    <p className="capitalize tracking-wide font-semibold">{`${user.first_name} ${user.last_name}`}</p>
                    <p className="uppercase text-[0.65rem] tracking-wider text-muted-foreground">Platform Administrator</p>
                </div>
            </div>
            <DropdownMenuItem className="flex justify-between whitespace-nowrap" disabled>
                <UserCog2 />
                Account Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="flex justify-between" variant="destructive" onClick={handleLogout}>
                <LogOutIcon />
                Logout
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
}

export default Navbar