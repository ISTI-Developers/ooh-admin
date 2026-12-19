/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useId, useMemo, useState } from "react";
import type { CheckedState } from "@radix-ui/react-checkbox";

import { TabsContent } from "../ui/tabs";
import { useDeleteRole, usePermissionGroups, useRole, useUpdateRolePermissions } from "@/hooks/use-roles";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import EditRoleDetails from "./edit-role-details";
import { Button } from "../ui/button";
import { Trash2Icon } from "lucide-react";
import { toast } from "sonner";
import Alert from "../dialog/alert";

function RoleItem({ id }: { id: string }) {
    const { data: permissions = [] } = usePermissionGroups();
    const { mutate: updateRolePermissions } = useUpdateRolePermissions();
    const { mutate: deleteRole } = useDeleteRole();
    const { data: role, isLoading } = useRole(id);

    const checkboxId = useId();

    const [viewAccess, setViewAccess] = useState({
        admin: false,
        client: false,
    });

    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

    // Get all available permission keys.
    const allPermissionKeys = useMemo(
        () => permissions.flatMap((group) =>
            group.actions.map((action) => action.key)
        ),
        [permissions]
    );

    const allKeys = useMemo(
        () => ["admin", "client", ...allPermissionKeys],
        [allPermissionKeys]
    );

    const selectedKeys = [
        ...(viewAccess.admin ? ["admin"] : []),
        ...(viewAccess.client ? ["client"] : []),
        ...selectedPermissions,
    ];

    const isAllChecked =
        allKeys.length > 0 &&
        allKeys.every((key) => selectedKeys.includes(key));

    const isPartiallyChecked =
        !isAllChecked && selectedKeys.length > 0;

    const handleRemoveRole = () => {
        deleteRole(id);
    }
    const handleUpdatePermissions = () => {
        if (!role) {
            toast.error("No role selected.")
            return;
        }
        updateRolePermissions({
            role_id: id,
            admin: viewAccess.admin,
            client: viewAccess.client,
            permissions: selectedPermissions
        })
    }
    // Toggle individual or multiple permissions.
    const updatePermissions = (keys: string[], checked: boolean) => {
        setSelectedPermissions((current) => {
            const next = new Set(current);

            keys.forEach((key) => {
                if (checked) {
                    next.add(key);
                } else {
                    next.delete(key);
                }
            });

            return Array.from(next);
        });
    };

    // Toggle everything, including viewing access.
    const toggleAll = (checked: boolean) => {
        setViewAccess({
            admin: checked,
            client: checked,
        });

        setSelectedPermissions(
            checked ? allPermissionKeys : []
        );
    };

    // Determine whether a permission group is checked.
    const getGroupState = (keys: string[]): CheckedState => {
        if (!keys.length) return false;

        const selectedCount = keys.filter((key) =>
            selectedPermissions.includes(key)
        ).length;

        if (selectedCount === 0) return false;
        if (selectedCount === keys.length) return true;

        return "indeterminate";
    };
    const hasChanges = useMemo(() => {
        const original = new Set(role?.permissions ?? []);
        const current = new Set(selectedPermissions);

        const permissionsChanged =
            original.size !== current.size ||
            [...original].some(permission => !current.has(permission));

        const accessChanged =
            !!role?.admin !== viewAccess.admin ||
            !!role?.client !== viewAccess.client;

        return permissionsChanged || accessChanged;
    }, [
        role?.permissions,
        role?.admin,
        role?.client,
        selectedPermissions,
        viewAccess.admin,
        viewAccess.client,
    ]);

    useEffect(() => {
        if (isLoading || !role) return;
        setViewAccess({
            admin: role.admin,
            client: role.client
        })
        setSelectedPermissions(role.permissions)
    }, [isLoading, role])

    if (isLoading || !role) {
        return (
            <TabsContent value={id} className="mt-0">
                <div className="py-8 text-center text-sm text-muted-foreground">
                    Loading role information...
                </div>
            </TabsContent>
        );
    }

    return (
        <TabsContent value={id} className="mt-0 min-h-0 space-y-5">
            <header className="flex justify-between gap-2">
                <EditRoleDetails
                    {...role}
                />
                {role.is_removable &&
                    <Alert title={`Delete ${role.name} role`} description="Are you sure you want to remove this role? Users associated with this role will be transferred to Guest role." action={{
                        onClick: () => handleRemoveRole(),
                        label: "Proceed"
                    }} asChild>
                        <Button variant="ghost" size="icon" className="ml-auto text-destructive hover:text-destructive hover:bg-destructive/10">
                            <Trash2Icon />
                        </Button>
                    </Alert>
                }
                {hasChanges &&
                    <Button type="button" onClick={handleUpdatePermissions}>Save Changes</Button>
                }
            </header>

            {/* Global Check All */}
            <div className="flex items-center justify-between gap-4 rounded-xl border bg-muted/30 p-4">
                <div>
                    <h3 className="font-semibold">Role Permissions</h3>
                    <p className="text-sm text-muted-foreground">
                        Manage access and available actions for this role.
                    </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <Checkbox
                        id={`${checkboxId}-all`}
                        checked={
                            isPartiallyChecked
                                ? "indeterminate"
                                : isAllChecked
                        }
                        onCheckedChange={(checked) =>
                            toggleAll(checked === true)
                        }
                    />
                    <Label
                        htmlFor={`${checkboxId}-all`}
                        className="cursor-pointer"
                    >
                        Check All
                    </Label>
                </div>
            </div>

            {/* Viewing Access */}
            <PermissionCard
                title="Viewing Access"
                checked={
                    viewAccess.admin && viewAccess.client
                        ? true
                        : viewAccess.admin || viewAccess.client
                            ? "indeterminate"
                            : false
                }
                onCheckAll={(checked) =>
                    setViewAccess({
                        admin: checked,
                        client: checked,
                    })
                }
            >
                {(["admin", "client"] as const).map((view) => (
                    <div key={view} className="flex items-center gap-2">
                        <Checkbox
                            id={`${checkboxId}-${view}`}
                            checked={viewAccess[view]}
                            onCheckedChange={(checked) =>
                                setViewAccess((current) => ({
                                    ...current,
                                    [view]: checked === true,
                                }))
                            }
                        />

                        <Label
                            htmlFor={`${checkboxId}-${view}`}
                            className="cursor-pointer capitalize"
                        >
                            {view}
                        </Label>
                    </div>
                ))}
            </PermissionCard>

            {/* Permission Groups */}
            <div className="space-y-3">
                {permissions.map((group) => {
                    const keys = group.actions.map((action) => action.key);

                    return (
                        <PermissionCard
                            key={group.permission_group_id}
                            title={group.name}
                            checked={getGroupState(keys)}
                            onCheckAll={(checked) =>
                                updatePermissions(keys, checked)
                            }
                        >
                            {group.actions.map((action) => (
                                <div
                                    key={action.permission_id}
                                    className="flex items-center gap-2"
                                >
                                    <Checkbox
                                        id={`${checkboxId}-${action.permission_id}`}
                                        checked={selectedPermissions.includes(action.key)}
                                        onCheckedChange={(checked) =>
                                            updatePermissions(
                                                [action.key],
                                                checked === true
                                            )
                                        }
                                    />

                                    <Label
                                        htmlFor={`${checkboxId}-${action.permission_id}`}
                                        className="cursor-pointer"
                                    >
                                        {action.label}
                                    </Label>
                                </div>
                            ))}
                        </PermissionCard>
                    );
                })}
            </div>
        </TabsContent>
    );
}

// Reusable permission group card.
function PermissionCard({
    title,
    checked,
    onCheckAll,
    children,
}: {
    title: string;
    checked: CheckedState;
    onCheckAll: (checked: boolean) => void;
    children: React.ReactNode;
}) {
    const id = useId();

    return (
        <section className="overflow-hidden rounded-xl border">
            <div className="flex items-center justify-between gap-4 border-b bg-muted/30 p-4">
                <h3 className="font-semibold">{title}</h3>

                <div className="flex shrink-0 items-center gap-2">
                    <Checkbox
                        id={`${id}-all`}
                        checked={checked}
                        onCheckedChange={(checked) =>
                            onCheckAll(checked === true)
                        }
                    />

                    <Label
                        htmlFor={`${id}-all`}
                        className="cursor-pointer text-sm font-medium"
                    >
                        Check All
                    </Label>
                </div>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 p-4">
                {children}
            </div>
        </section>
    );
}

export default RoleItem;
