import Loader from "@/components/loader";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BasicInfoTab from "@/components/users/basic-info-tab";
import CompanyInfoTab from "@/components/users/company-info-tab";
import LoginInfoTab from "@/components/users/login-info-tab";
import { useUser } from "@/hooks/use-users"
import { useRole } from "@/hooks/use-roles";
import { cn } from "cn";
import { type ReactNode } from "react";
import { getStatus } from "@/lib/functions/misc";
import UserDropdown from "./user-dropdown";
import { Button } from "@/components/ui/button";

interface UserSheetProps {
    account_id?: string
}

function UserSheet({ account_id }: UserSheetProps) {
    const { data: user, isLoading, isError, error } = useUser(account_id);


    const { data: role } = useRole(user?.role_id)

    const { label, className, icon: StatusIcon } = getStatus(user?.status ?? 1)


    if (!user && isLoading) return <SheetContainer>
        <Loader className="w-full h-20 rounded-xl" />
    </SheetContainer>

    if (!user || isError) return <SheetContainer>
        <p>{error?.message ?? "An error occured."}</p>
    </SheetContainer>


    return (
        <>
            <SheetContainer className="space-y-4">
                <header className="flex items-center gap-4">
                    <Avatar className="size-16">
                        <AvatarFallback className="text-xl font-semibold">{`${user.first_name.charAt(0)}${user.last_name.charAt(0)}`}</AvatarFallback>
                    </Avatar>
                    <div className="flex items-center gap-4 justify-between w-full">
                        <div>
                            <p className="font-medium text-lg truncate max-w-3xs">{`${user.first_name} ${user.last_name}`}</p>
                            <p className="text-muted-foreground text-sm truncate max-w-3xs">{role?.name}</p>
                        </div>
                        <Badge className={cn("ml-auto py-2.5", className)}>
                            <StatusIcon />
                            {label}
                        </Badge>
                        <UserDropdown account_id={user.account_id} trigger={<Button variant="outline">
                            Options
                        </Button>} />
                    </div>
                </header>
                <Tabs defaultValue="basic">
                    <TabsList variant="line">
                        <TabsTrigger value="basic">Basic Info</TabsTrigger>
                        <TabsTrigger value="company">Company Info</TabsTrigger>
                        <TabsTrigger value="login">Login Info</TabsTrigger>
                    </TabsList>
                    <TabsContent value="basic" className="flex flex-col gap-4 py-4">
                        <BasicInfoTab user={user} />
                    </TabsContent>
                    <TabsContent value="company" className="flex flex-col gap-4 py-4">
                        <CompanyInfoTab user={user} />
                    </TabsContent>
                    <TabsContent value="login" className="flex flex-col gap-4 py-4">
                        <LoginInfoTab user={user} />
                    </TabsContent>
                </Tabs>
            </SheetContainer >
        </>
    )
}

const SheetContainer = ({ children, className }: { children: ReactNode; className?: string }) => {
    return <SheetContent className="rounded-l-2xl lg:max-w-lg!">
        <SheetHeader>
            <SheetTitle>Member Details</SheetTitle>
            <SheetDescription>Manage user's information and others</SheetDescription>
        </SheetHeader>
        <section className={cn("px-6", className)}>
            {children}
        </section>
    </SheetContent>
}

export default UserSheet
