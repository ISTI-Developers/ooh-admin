import { createColumnHelper } from "@tanstack/react-table";
import type { DataTableFeatures } from "../features";
import type { Company } from "../schema/company.schema";
import CompanyNameCell from "../cells/companies/company-name";
import { Badge } from "@/components/ui/badge";
import MembersCell from "../cells/companies/members"
import ActionCell from "../cells/companies/company-action";

const columnHelper = createColumnHelper<DataTableFeatures, Company>();

export const columns = columnHelper.columns([
    columnHelper.accessor("name", {
        header: "Company",
        cell: CompanyNameCell,
        enableColumnFilter: false,
        meta: {
            width: 150
        }
    }),
    columnHelper.accessor((company) => company.address ?? "N/A", {
        id: "address",
        header: "Address",
        enableColumnFilter: false,
        enableSorting: false
    }),
    columnHelper.accessor((company) => company.company_id, {
        id: "members",
        header: "Members",
        cell: MembersCell,
        enableColumnFilter: false,
        enableSorting: false
    }),
    columnHelper.accessor("status", {
        header: "Status",
        cell: () => <Badge>Active</Badge>,
        enableColumnFilter: false,
        enableSorting: false
    }),
    columnHelper.display({
        id: "actions",
        cell: ActionCell,
        enableColumnFilter: false,
        enableSorting: false
    })
])