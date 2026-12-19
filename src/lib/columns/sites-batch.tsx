import { createColumnHelper } from "@tanstack/react-table";
import type { DataTableFeatures } from "../features";
import type { SiteValues } from "../schema/sites.schema";
import { formatNumber } from "../utils";

const columnHelper = createColumnHelper<DataTableFeatures, SiteValues>();

export const columns = columnHelper.columns([
    columnHelper.accessor("site_code", {
        header: "Site",
        cell: ({ row }) => {
            return <>
                <p className="font-semibold">{row.original.site_code}</p>
            </>
        },
        meta: {
            width: 200
        }
    }),
    columnHelper.accessor("address", {
        header: "Address",
        cell: ({ row }) => {
            return <>
                <p title={row.getValue("address")}
                    className="uppercase text-xs tracking-wide whitespace-break-spaces min-w-75">{row.getValue("address") ?? "---"}</p>
            </>
        },

    }),
    columnHelper.accessor("size", {
        header: "Size",
        meta: {
            width: 100
        }
    }),
    columnHelper.accessor("board_facing", {
        header: "Facing",
        cell: ({ row }) => row.getValue("board_facing"),
        meta: {
            width: 175
        }
    }),
    columnHelper.accessor("bound", {
        header: "Bound",
        cell: ({ row }) => row.getValue("bound") || "---"
    }),
    columnHelper.accessor("srp", {
        header: "SRP",
        cell: ({ row }) => formatNumber(row.getValue("srp")),
        meta: {
            width: 125
        }
    }),
    columnHelper.accessor("traffic_count", {
        header: "Traffic Count",
        cell: ({ row }) => formatNumber(row.getValue("traffic_count"), { style: "decimal", minimumFractionDigits: 0 }),
        meta: {
            width: 125
        }
    }),
    columnHelper.accessor("vicinity_population", {
        header: "Vicinity Population",
        cell: ({ row }) => formatNumber(row.getValue("vicinity_population"), { style: "decimal", minimumFractionDigits: 0 }),
        meta: {
            width: 125
        }
    }),
    columnHelper.accessor("ideal_view", {
        header: "Ideal View",
        cell: ({ row }) => <>
            <p className="w-full max-w-75 truncate">{row.getValue("ideal_view")}</p>
        </>,
        meta: {
            width: 200
        }
    }),
    // columnHelper.display({
    //     id: "actions",
    //     cell: () => {
    //         return <>
    //             <Button type="button" variant="ghost" size="icon-sm" className="bg-background"><PenIcon /></Button>
    //         </>
    //     },
    //     meta: {
    //         width: 100,
    //         isCentered: true,
    //         isSticky: true
    //     }

    // }),
])