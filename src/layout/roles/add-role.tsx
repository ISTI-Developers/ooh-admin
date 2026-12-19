import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAddRole } from "@/hooks/use-roles";
import { PlusIcon } from "lucide-react";
import { useState } from "react"

interface AddRoleProps {
    onSuccess: (id: string) => void;
}
const DEFAULT_DETAILS = {
    name: "",
    description: ""
}

function AddRole({ onSuccess }: AddRoleProps) {
    const { mutate: addRole, isPending, isError, error } = useAddRole();
    const [open, setOpen] = useState(false);
    const [details, setDetails] = useState(DEFAULT_DETAILS)

    const handleSubmit = () => {
        addRole(details, {
            onSuccess: (data) => {
                onSuccess(data.response!)
                setOpen(false);
                setDetails(DEFAULT_DETAILS)
            }
        })
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="w-full justify-start gap-2">
                    <PlusIcon className="size-4" />
                    Add Role
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Role</DialogTitle>
                    <DialogDescription>
                        Create a new role with custom permissions.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-2">
                    <Label htmlFor="role-name">Role Name</Label>
                    <Input
                        id="role-name"
                        autoFocus
                        placeholder="e.g. Admin"
                        value={details.name}
                        onChange={(e) => setDetails(prev => ({
                            ...prev,
                            name: e.target.value
                        }))}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="role-description">Description</Label>
                    <Textarea
                        id="role-description"
                        autoFocus
                        placeholder="e.g. Role for admin users"
                        value={details.description}
                        onChange={(e) => setDetails(prev => ({
                            ...prev,
                            description: e.target.value
                        }))}
                    />
                </div>
                {isError && (
                    <p className="text-sm text-destructive">
                        {error.message}
                    </p>
                )}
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
                        disabled={!details.description.trim() || !details.name.trim()}
                        onClick={handleSubmit}
                    >
                        {isPending
                            ? "Creating..."
                            : "Create Role"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default AddRole