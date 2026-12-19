import { useState } from 'react'
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { CheckIcon, PencilIcon, XIcon } from 'lucide-react';
import type { PermissionGroup } from '@/lib/types/roles';
import { useEditPermissionGroupName } from '@/hooks/use-roles';

function EditPermissionGroupName({ name: permissionGroupName, permission_group_id }: PermissionGroup) {
    const [editingName, setEditingName] = useState(false);
    const [name, setName] = useState("");
    const { mutate: editPermissionGroupName } = useEditPermissionGroupName()

    const handleRename = () => {
        if (!name.trim()) return;

        editPermissionGroupName({ name, permission_group_id }, {
            onSuccess: () => {
                setEditingName(false)
            }
        })

    };

    return (
        <div className="space-y-2">
            {editingName ? (
                <div className="flex items-center gap-2">
                    <Input
                        autoFocus
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleRename();
                            if (e.key === "Escape") setEditingName(false);
                        }}
                    />
                    <Button size="icon" onClick={handleRename}>
                        <CheckIcon />
                    </Button>
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setEditingName(false)}
                    >
                        <XIcon />
                    </Button>
                </div>
            ) : (
                <button
                    type="button"
                    className="flex items-center gap-2 text-left"
                    onClick={() => {
                        setName(permissionGroupName);
                        setEditingName(true);
                    }}
                >
                    <h3 className="text-lg font-semibold">{permissionGroupName}</h3>
                    <PencilIcon className="size-4 text-muted-foreground" />
                </button>
            )}
            <p className="text-sm text-muted-foreground">
                Manage available actions for this permission group.
            </p>
        </div>
    )
}

export default EditPermissionGroupName