import { createColumnHelper } from "@tanstack/react-table";
import { type DataTableFeatures } from "../features";
import type { UserPreview } from "../schema/users.schema";
import NameCell from "../cells/users/name";
import CompanyCell from "../cells/users/company";
import RoleCell from "../cells/users/role";
import StatusCell from "../cells/users/status";
import UserDropdown from "@/layout/users/user-dropdown";
import { Button } from "@/components/ui/button";
import { EllipsisVertical } from "lucide-react";

const columnHelper = createColumnHelper<DataTableFeatures, UserPreview>();

interface UserColumnsProps {
    onUserSelect: (account_id: string) => void;
}
export const useColumns = ({ onUserSelect }: UserColumnsProps) => {
    return columnHelper.columns([
        columnHelper.accessor((user) => `${user.first_name} ${user.last_name}`, {
            id: "name",
            header: "Name",
            cell: (cell) => <NameCell cell={cell} onSelect={onUserSelect} />,

            meta: {
                width: 200
            }
        }),
        columnHelper.accessor("email_address", {
            header: "Email Address",
        }),
        columnHelper.accessor("company_id", {
            header: "Company",
            cell: CompanyCell,
        }),
        columnHelper.accessor("role_id", {
            header: "Role",
            cell: RoleCell,
        }),
        columnHelper.accessor("status", {
            header: "Status",
            cell: StatusCell
        }),
        columnHelper.display({
            id: "actions",
            cell: ({ row }) => <UserDropdown account_id={row.original.account_id}
                trigger={<Button variant="ghost" size="icon" disabled={row.original.status === 0}>
                    <EllipsisVertical />
                </Button>} />,
            meta: {

                isCentered: true
            }
        })
    ])
}