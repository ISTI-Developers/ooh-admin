
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    PlusIcon,
    Trash2Icon,

} from "lucide-react";

import {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAddPermission, useDeletePermission, useDeletePermissionGroup, usePermissionGroups } from "@/hooks/use-roles";
import { AddPermissionGroup } from "./add-permission-group";
import EditPermissionGroupName from "@/components/roles/edit-permission-group-name";

type Permission = {
    key: string;
    label: string;
};

function PermissionGroupTab() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: groups = [], isLoading } = usePermissionGroups();
    const { mutate: addPermission } = useAddPermission();
    const { mutate: deletePermission } = useDeletePermission();
    const { mutate: deletePermissionGroup } = useDeletePermissionGroup()

    const [addingPermission, setAddingPermission] = useState(false);
    const [newPermission, setNewPermission] = useState<Permission>({
        key: "",
        label: "",
    });

    const requestedTab = searchParams.get("g");

    const activeTab =
        groups.find(
            (group) => String(group.permission_group_id) === requestedTab
        )
            ? requestedTab!
            : String(groups[0]?.permission_group_id ?? "");

    const activeGroup = groups.find(
        (group) => String(group.permission_group_id) === activeTab
    );

    const handleAddPermission = () => {
        if (
            !activeGroup ||
            !newPermission.key.trim() ||
            !newPermission.label.trim()
        ) return;

        const permission = {
            key: newPermission.key.trim(),
            label: newPermission.label.trim(),
        };

        addPermission({ permission_group_id: activeGroup.permission_group_id, ...permission }, {
            onSuccess: () => {
                setNewPermission({ key: "", label: "" });
                setAddingPermission(false);
            }
        })
    };

    const handleRemovePermission = (permission_id: string) => {
        if (!activeGroup) return;

        deletePermission(permission_id)
    };

    const handleRemovePermissionGroup = (permission_group_id: string) => {
        if (!activeGroup) return;

        deletePermissionGroup(permission_group_id)
    }

    if (isLoading) return <div>Loading permissions...</div>;

    return (
        <Tabs
            value={activeTab}
            onValueChange={(value) => {
                setSearchParams((prev) => {
                    const params = new URLSearchParams(prev);
                    params.set("g", value);
                    return params;
                });
                setAddingPermission(false);
            }}
            orientation="vertical"
            className="flex w-full flex-row gap-6"
        >
            <TabsList className="flex h-auto w-64 shrink-0 flex-col items-stretch justify-start gap-1 bg-transparent p-0">
                {groups.map((group) => (
                    <TabsTrigger
                        key={group.permission_group_id}
                        value={String(group.permission_group_id)}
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
                        {group.name}
                    </TabsTrigger>
                ))}
                <div className="mt-3 border-t pt-3">
                    <AddPermissionGroup onSuccess={(id) => {
                        setSearchParams((prev) => {
                            const params = new URLSearchParams(prev);
                            params.set("g", id);
                            return params;
                        });
                    }} />
                </div>
            </TabsList>

            <div className="min-w-0 flex-1">
                {groups.map((group) => (
                    <TabsContent
                        key={group.permission_group_id}
                        value={String(group.permission_group_id)}
                        className="relative mt-0 space-y-5"
                    >
                        <div className="flex justify-between">
                            {/* Editable group name */}
                            <EditPermissionGroupName {...group} />
                            <Button onClick={() => handleRemovePermissionGroup(group.permission_group_id)} variant="destructive" size="icon-lg">
                                <Trash2Icon />
                            </Button>
                        </div>

                        {/* Permission list heading */}
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium">
                                Permissions ({group.actions.length})
                            </h4>

                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setAddingPermission((prev) => !prev)}
                            >
                                <PlusIcon />
                                Add Permission
                            </Button>
                        </div>

                        {/* Add permission form */}
                        {addingPermission && (
                            <div className="space-y-3 rounded-lg border p-4">
                                <Input
                                    placeholder="Permission key (e.g. sites.export)"
                                    value={newPermission.key}
                                    onChange={(e) =>
                                        setNewPermission((prev) => ({
                                            ...prev,
                                            key: e.target.value,
                                        }))
                                    }
                                />
                                <Input
                                    placeholder="Label (e.g. Export Sites)"
                                    value={newPermission.label}
                                    onChange={(e) =>
                                        setNewPermission((prev) => ({
                                            ...prev,
                                            label: e.target.value,
                                        }))
                                    }
                                />
                                <div className="flex justify-end gap-2">
                                    <Button
                                        variant="ghost"
                                        onClick={() => setAddingPermission(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button onClick={handleAddPermission}>
                                        Add Permission
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Vertical permission list */}
                        <div className="overflow-hidden rounded-lg border">
                            {group.actions.length === 0 ? (
                                <p className="p-6 text-center text-sm text-muted-foreground">
                                    No permissions available.
                                </p>
                            ) : (
                                group.actions.map((permission, index) => (
                                    <div key={permission.key}>
                                        {index > 0 && <Separator />}

                                        <div className="flex items-center justify-between gap-4 p-4 hover:bg-muted/30">
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium">
                                                    {permission.label}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {permission.key}
                                                </p>
                                            </div>

                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                className="shrink-0 text-destructive hover:text-destructive"
                                                onClick={() =>
                                                    handleRemovePermission(permission.permission_id)
                                                }
                                                aria-label={`Remove ${permission.label}`}
                                            >
                                                <Trash2Icon />
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </TabsContent>
                ))}
            </div>
        </Tabs>
    );
}

export default PermissionGroupTab;
