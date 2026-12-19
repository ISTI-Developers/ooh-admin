import { Badge } from "@/components/ui/badge";
import { useType } from "@/hooks/use-misc";
import type { DataTableFeatures } from "@/lib/features"
import type { Site } from "@/lib/schema/sites.schema"
import type { CellContext } from "@tanstack/react-table"

function SiteTypeCell({ row }: CellContext<DataTableFeatures, Site>) {
    const site = row.original;
    const type = useType(site.type);
    return (
        <>
            <Badge variant="secondary" className="rounded-lg uppercase">{type?.name}</Badge>
        </>
    )
}

export default SiteTypeCell