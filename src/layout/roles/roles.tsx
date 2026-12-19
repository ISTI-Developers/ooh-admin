import RoleItem from "@/components/roles/role-item";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRoles } from "@/hooks/use-roles";
import { useSearchParams } from "react-router-dom";
import AddRole from "./add-role";

function RolesTab() {
    const { data: roles = [], isLoading } = useRoles();
    const [searchParams, setSearchParams] = useSearchParams();

    const requestedTab = searchParams.get("r");

    const activeTab =
        roles.find(
            (role) => role.role_id === requestedTab
        )
            ? requestedTab!
            : String(roles[0]?.role_id ?? "");


    if (isLoading) return <div>Loading roles...</div>;

    return (
        <Tabs
            value={activeTab}
            onValueChange={(value) => {
                setSearchParams((prev) => {
                    const params = new URLSearchParams(prev);
                    params.set("r", value);
                    return params;
                });
            }}
            orientation="vertical"
            className="flex w-full flex-row gap-6">
            <TabsList className="flex h-auto w-64 shrink-0 flex-col items-stretch justify-start gap-1 bg-transparent p-0">
                {roles.map((role) => (
                    <TabsTrigger
                        key={role.role_id}
                        value={role.role_id}
                        className="
                        group-data-vertical/tabs:py-2
                        group-data-vertical/tabs:px-4
                            w-full justify-start rounded-lg
                            px-4 py-4 text-sm font-medium
                            data-[state=active]:bg-primary/10
                            data-[state=active]:text-primary
                            data-[state=active]:shadow-none
                        "
                    >
                        {role.name}
                    </TabsTrigger>
                ))}
                <div className="mt-3 border-t pt-3">
                    <AddRole onSuccess={(id) => {
                        setSearchParams((prev) => {
                            const params = new URLSearchParams(prev);
                            params.set("r", id);
                            return params;
                        });
                    }} />
                </div>
            </TabsList>
            <div className="min-w-0 flex-1">
                {roles.map(role => (
                    <RoleItem key={role.role_id} id={role.role_id} />
                ))}
            </div>
        </Tabs>
    )
}

export default RolesTab