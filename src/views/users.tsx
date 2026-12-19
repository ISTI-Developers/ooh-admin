import DataTable from "@/components/data-table";
import { Sheet, } from "@/components/ui/sheet";
import { useUsers } from "@/hooks/use-users";
import AddUserSheet from "@/layout/users/user-add";
import UserSheet from "@/layout/users/user-sheet";
import { useColumns } from "@/lib/columns/users";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Users() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: users = [] } = useUsers();
    const [accountID, setAccountID] = useState<string | undefined>();

    const columns = useColumns({
        onUserSelect: (id) => {
            setAccountID(id);
            setSearchParams(prev => {
                const url = new URLSearchParams(prev);

                url.set("u", id)
                return url;
            })
        }
    })

    const onClose = () => {
        setAccountID(undefined)
        setSearchParams(prev => {
            const url = new URLSearchParams(prev);

            url.delete("u");
            return url
        })
    }

    const open = !!accountID || !!searchParams.get("u");
    return (
        <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
            <header className="shrink-0 leading-none font-heading">
                <p className="font-bold">Users Management</p>
                <p className="text-xs text-muted-foreground">
                    Manage users and their memberships
                </p>
            </header>
            <main className="min-h-0 flex-1">
                <DataTable tableKey="users" columns={columns} data={users}>
                    <AddUserSheet />
                </DataTable>
            </main>
            <Sheet modal={false} open={open} onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}>
                {open &&
                    <div className="fixed bg-black/10 backdrop-blur w-full h-full top-0 left-0 z-30 pointer-events-auto transition-all" onClick={onClose} />
                }
                <UserSheet account_id={searchParams.get("u") ?? accountID} />
            </Sheet>
        </div>
    )
}

export default Users