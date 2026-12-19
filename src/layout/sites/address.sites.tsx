import Detail from '@/components/detail'
import { Button } from '@/components/ui/button';
import { useAreas } from '@/hooks/use-locations'
import type { Site } from '@/lib/schema/sites.schema'
import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';

function SiteAddressInformation({ site }: { site: Site }) {
    const { data: areas } = useAreas();

    const area = useMemo(() => {
        if (!areas) return;

        return areas.find(a => a.code === site.site_code.substring(7, 10))
    }, [areas, site])
    return (
        <div className="bg-white rounded-xl border h-fit">
            <header className="p-4 flex items-center gap-2 border-b">
                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">02</p>
                <div className="flex flex-col">
                    <p className="font-semibold text-primary">Location Information</p>
                </div>
            </header>
            <main className="flex flex-col p-4 pt-0">
                <Detail label="Division" value={site.region} />
                <Detail label="City" value={site.city} />
                <Detail label="Area" value={area?.area} />
                <Detail label="Address" value={site.bound} className="capitalize" />
                <Detail label="Street View" value={
                    <Button variant="ghost" className="p-0 h-0" asChild>
                        <a href={site?.ideal_view ?? ""} target='_blank' className='flex items-center text-primary font-semibold'>
                            View
                            <ArrowUpRight className='shrink-0' />
                        </a>
                    </Button>
                } className="capitalize" />
            </main>
        </div>
    )
}

export default SiteAddressInformation