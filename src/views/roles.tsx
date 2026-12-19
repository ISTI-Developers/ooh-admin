import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PermissionGroupTab from "@/layout/roles/permission-group"
import RolesTab from "@/layout/roles/roles"
import { useState } from "react"
import { useSearchParams } from "react-router-dom"

function Roles() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [activeTab, setActiveTab] = useState(searchParams.get("t") ?? "roles")
    return (
        <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
            <header className="shrink-0 leading-none font-heading">
                <p className="font-bold">Roles and Accesses Management</p>
                <p className="text-xs text-muted-foreground">
                    Manage Roles, Permission Groups, and Accesses here.
                </p>
            </header>
            <main className="min-h-0 flex-1">
                <Tabs value={activeTab} onValueChange={(value) => {
                    setActiveTab(value);
                    setSearchParams({ t: value })
                }}>
                    <TabsList className="w-full bg-white *:data-[state=active]:bg-main/15 *:data-[state=active]:text-main *:data-[state=active]:font-semibold">
                        <TabsTrigger value="roles">Roles</TabsTrigger>
                        <TabsTrigger value="permissions">Permission Groups</TabsTrigger>
                        <TabsTrigger value="accesses">Advanced Accesses</TabsTrigger>
                    </TabsList>
                    <TabsContent value="roles" className="bg-card rounded-2xl p-4">
                        <RolesTab />
                    </TabsContent>
                    <TabsContent value="permissions" className="bg-card rounded-2xl p-4">
                        <PermissionGroupTab />
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}

export default Roles