import Alert from "@/components/dialog/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRoles } from "@/hooks/use-roles";
import { useUpdateUser, useUser } from "@/hooks/use-users";
import type { UserSchema } from "@/lib/schema/users.schema";
import { useState, type ReactNode } from "react";

function UserDropdown({ account_id, trigger }: { account_id: string; trigger: ReactNode }) {
    const [open, setOpen] = useState(false)
    const { data: user } = useUser(account_id)
    const { mutate: updateUser } = useUpdateUser();
    const { data: roles = [], isLoading: rolesLoading } = useRoles();
    const [selectedRoleId, setSelectedRoleId] = useState<string>();

    const isTerminated = user?.status === 0;
    const isDisabled = user?.status === 2;

    const handleUpdateInfo = (data: Partial<UserSchema>, table: string = "user_accounts") => {
        if (!user?.account_id) return;

        updateUser({ account_id: user.account_id, data, table }, {
            onSuccess: () => {
                setOpen(false)
            }
        })
    }
    return (
        <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
            <DropdownMenuTrigger asChild>
                {trigger}
            </DropdownMenuTrigger>
            <DropdownMenuContent side="bottom" align="end" className="w-full flex flex-col">

                <Alert title="Reset Password" description="">
                    <DropdownMenuItem onSelect={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                    }}>
                        Reset Password
                    </DropdownMenuItem>
                </Alert>
                <Dialog onOpenChange={(open) => {
                    if (open) setSelectedRoleId(user?.role_id);
                }}>
                    <DialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                        }}>Change Role</DropdownMenuItem>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Change user role</DialogTitle>
                            <DialogDescription>Select the role to assign to {user?.first_name} {user?.last_name}.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-2">
                            <Label htmlFor="user-role">Role</Label>
                            <Select value={selectedRoleId ?? user?.role_id} onValueChange={setSelectedRoleId} disabled={rolesLoading}>
                                <SelectTrigger id="user-role" className="w-full">
                                    <SelectValue placeholder={rolesLoading ? "Loading roles..." : "Select a role"} />
                                </SelectTrigger>
                                <SelectContent>
                                    {roles.map((role) => <SelectItem key={role.role_id} value={role.role_id}>{role.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline" onClick={() => setSelectedRoleId(user?.role_id)}>Cancel</Button>
                            </DialogClose>
                            <DialogClose asChild>
                                <Button disabled={!selectedRoleId || selectedRoleId === user?.role_id || rolesLoading} onClick={() => {
                                    if (selectedRoleId) handleUpdateInfo({ role_id: selectedRoleId });
                                }}>Save role</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
                {!isTerminated &&
                    <>
                        {isDisabled ?
                            <Alert title="Enable Account" action={{
                                onClick: () => {
                                    handleUpdateInfo({ status: 1 })
                                },
                                label: "Enable",
                            }} description="Enable this account?">
                                <DropdownMenuItem onSelect={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                }}>Enable Account</DropdownMenuItem>
                            </Alert> : <Alert title="Disable Account" description="Are you sure you want to disable this account? The user may not access the platform unless you enabled them." action={{
                                onClick: () => {
                                    handleUpdateInfo({ status: 2 })
                                },
                                label: "Disable",
                                variant: "destructive"
                            }}>
                                <DropdownMenuItem variant="destructive" onSelect={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                }}>Disable Account</DropdownMenuItem>
                            </Alert>}
                        <Alert title="Terminate Account" description="Are you sure you want to terminate this account? This action is irreversible." action={{
                            onClick: () => {
                                handleUpdateInfo({ status: 0 })
                            },
                            label: "Terminate",
                            variant: "destructive"
                        }}>
                            <DropdownMenuItem variant="destructive" onSelect={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                            }}>Terminate Account</DropdownMenuItem>
                        </Alert>
                    </>
                }
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default UserDropdown