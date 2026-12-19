import Detail from "@/components/detail"
import { useCompany } from "@/hooks/use-companies"
import { useType } from "@/hooks/use-misc"
import type { Site } from "@/lib/schema/sites.schema"
import { formatNumber } from "@/lib/utils"

function SiteSpecifications({ site }: { site: Site }) {
    const { data: company } = useCompany(site?.company_id)
    const type = useType(site?.type ?? 0)
    return (
        <div className="bg-white rounded-xl border">
            <header className="p-4 flex items-center gap-2 border-b">
                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">01</p>
                <div className="flex flex-col">
                    <p className="font-semibold text-primary">Site Specifications</p>
                </div>
            </header>
            <main className="flex flex-col p-4 pt-0">
                <Detail label="Board Type" value={type?.name} />
                <Detail label="Dimensions" value={site.size} />
                <Detail label="Board Facing" value={`Facing ${site.board_facing}`} />
                <Detail label="Bound/Traffic" value={site.bound} className="capitalize" />
                <Detail label="Site Owner" value={company?.name} className="capitalize" />
                <Detail label="SRP" value={formatNumber(site.srp)} />
                <Detail label="Traffic Count" value={formatNumber(site.traffic_count, { style: "decimal", minimumFractionDigits: 0 })} />
                <Detail label="Population" value={formatNumber(site.vicinity_population, { style: "decimal", minimumFractionDigits: 0 })} />
            </main>
        </div>

    )
}

export default SiteSpecifications