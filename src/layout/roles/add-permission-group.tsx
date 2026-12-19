
import { useState, type SubmitEvent } from "react";
import { PlusIcon } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddPermissionGroup } from "@/hooks/use-roles";

interface AddPermissionGroupProps {
    onSuccess: (id: string) => void;
}
export function AddPermissionGroup({ onSuccess }: AddPermissionGroupProps) {
    const { mutate: addPermissionGroup, isError, error, isPending } = useAddPermissionGroup();
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");


    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();

        if (!name.trim()) return;
        addPermissionGroup(name, {
            onSuccess: (data) => {
                setOpen(false);
                onSuccess(data.response ?? "")
            }
        })
    };

    return (
        <>
            <Button
                variant="outline"
                className="w-full justify-start gap-2"
                onClick={() => setOpen(true)}
            >
                <PlusIcon className="size-4" />
                Add Permission Group
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <form onSubmit={handleSubmit}>
                        <DialogHeader>
                            <DialogTitle>Add Permission Group</DialogTitle>
                            <DialogDescription>
                                Create a new group to organize permissions.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-2 py-6">
                            <Label htmlFor="group-name">Group Name</Label>
                            <Input
                                id="group-name"
                                autoFocus
                                placeholder="e.g. Reports Management"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            {isError && (
                                <p className="text-sm text-destructive">
                                    {error.message}
                                </p>
                            )}
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setOpen(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={!name.trim() || isPending}
                            >
                                {isPending
                                    ? "Creating..."
                                    : "Create Group"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
