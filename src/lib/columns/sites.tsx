import { createColumnHelper } from "@tanstack/react-table";
import { type DataTableFeatures } from "../features";
import type { Site } from "../schema/sites.schema";
import SiteCodeCell from "../cells/sites/site-code";
import { formatNumber } from "../utils";
import SiteTypeCell from "../cells/sites/site-type";
import SiteActionsCell from "../cells/sites/site-actions";

const columnHelper = createColumnHelper<DataTableFeatures, Site>();

export const columns = columnHelper.columns([
    columnHelper.accessor("site_code", {
        header: "Site",
        cell: SiteCodeCell,
        enableColumnFilter: false,
        meta: {
            width: 225
        }
    }),
    columnHelper.accessor("address", {
        header: "Address",
        cell: ({ row }) => {
            return <a href={row.original.ideal_view} target="_blank" title={row.getValue("address")}
                className="uppercase text-xs tracking-wide whitespace-break-spaces line-clamp-2">{row.getValue("address") ?? "---"}</a>
        },
        enableColumnFilter: false,
    }),
    columnHelper.accessor("size", {
        header: "Size",
        meta: {
            width: 100
        }
    }),
    columnHelper.accessor("srp", {
        header: "SRP",
        cell: ({ row }) => {
            const srp = row.getValue<number>("srp");
            return formatNumber(srp);
        },
        meta: {
            width: 100
        }
    }),
    columnHelper.accessor("type", {
        header: "Type",
        cell: SiteTypeCell,
        enableColumnFilter: true,
        meta: {
            width: 100
        }
    }),
    columnHelper.accessor("remarks", {
        header: "Remarks",
        cell: ({ row }) => {
            return <p title={row.getValue("remarks")}
                className="uppercase text-xs tracking-wide whitespace-break-spaces line-clamp-2">{row.getValue("remarks") ?? "---"}</p>
        },
        meta: {
            width: 200
        }
    }),
    columnHelper.display({
        id: "actions",
        cell: SiteActionsCell,
        meta: {
            width: 100,
            isCentered: true
        }

    }),
])