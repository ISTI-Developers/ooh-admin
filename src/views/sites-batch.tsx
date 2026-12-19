import DataTable from '@/components/data-table';
import { FileDropField } from '@/components/file-dropfield';
import ScreenLoader from '@/components/screen-loader';
import CompanySelector from '@/components/select/company-selector';
import { type DivisionProps } from '@/components/select/division-selector';
import { Button } from '@/components/ui/button'
import { useCompany } from '@/hooks/use-companies';
import { useAreas, useCities, useLocations } from '@/hooks/use-locations';
import { useTypes } from '@/hooks/use-misc';
import { useBatchUploadSites, useSites } from '@/hooks/use-sites'
import { columns } from '@/lib/columns/sites-batch';
import { getAddressFromLatLng } from '@/lib/google';
import type { SiteValues } from '@/lib/schema/sites.schema';
import { createSiteCodeCounters, generateSiteCode, processExcelData } from '@/lib/utils';
import { useAuth } from '@/providers/auth';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { DownloadIcon, Loader2Icon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

function SitesBatch() {
    const targetRef = useRef<HTMLDivElement>(null);
    const geocoding = useMapsLibrary("geocoding");
    const navigate = useNavigate();
    const { user } = useAuth();
    const { data: regions = [], isLoading: isRegionLoading } = useLocations<DivisionProps>();
    const { data: cities = [], isLoading: isCityLoading } = useCities();
    const { data: areas = [], isLoading: isAreaLoading } = useAreas();
    const { data: types = [], isLoading: isTypeLoading } = useTypes();
    const { data: sites = [], isLoading: isSiteLoading } = useSites();
    const { mutate: addMultipleSites, isPending } = useBatchUploadSites();

    const [rows, setRows] = useState<SiteValues[]>([])
    const [companyID, setCompanyID] = useState(user?.company_id)
    const [isProcessing, setIsProcessing] = useState(false);
    const [processedCount, setProcessedCount] = useState(0);
    const [dataSize, setDataSize] = useState(0)

    const { data: company, isLoading: isCompanyLoading } = useCompany(companyID)

    const isLoading = isRegionLoading || isCityLoading || isAreaLoading || isTypeLoading || isSiteLoading || isCompanyLoading;

    const counters = createSiteCodeCounters(sites.map(({ site_code }) => ({ site_code })));
    const geocoder = useMemo(() => {
        if (!geocoding) return null

        return new geocoding.Geocoder()
    }, [geocoding])

    const processFile = (file: File | null) => {
        if (isLoading || !user || !company || !geocoder) return;

        if (!file) {
            setRows([])
            return;
        }
        const reader = new FileReader();

        reader.onload = async (event) => {
            const data = event.target?.result;

            if (!(data instanceof ArrayBuffer)) return;
            setIsProcessing(true);

            const preprocessedSites = processExcelData(data);

            setDataSize(preprocessedSites.length);

            const processedSites: SiteValues[] = [];

            for (const item of preprocessedSites) {

                const type = types.find(t => t.name.toLowerCase() === item.type.toLowerCase());
                const area = areas.find(a => a.area_id === item.area);
                const region = regions.find(r => r.division_id === item.region)
                const city = cities.find(c => c.city_id === item.city);

                if (!region || !city) throw new Error("ERR LOCATION_MISSING");
                let address = item.address;

                if (item.address.trim().length === 0) {

                    const result = await getAddressFromLatLng(
                        geocoder,
                        item.latitude,
                        item.longitude
                    )
                    if (result) {
                        address = result.address
                    }
                }

                processedSites.push({
                    ...item,
                    type: type?.type_id ?? 0,
                    area: area?.area ?? "AAA",
                    address: address,
                    region: region.division_name,
                    city: city.city_name,
                    company_id: company.company_id,
                    site_code: generateSiteCode(counters, { companyCode: company.code, areaCode: area?.code ?? "AAA", cityCode: city.city_code, region: region.division_id }),
                })
                setProcessedCount(prev => prev + 1)
            }

            setRows(processedSites);
            setIsProcessing(false);
        }

        reader.onerror = () => {
            toast.error("Failed to read the file.")
            console.error("Failed to read the file.");
        };

        reader.readAsArrayBuffer(file);

    }

    const handleSubmit = () => {
        addMultipleSites(rows, {
            onSuccess: () => {
                navigate("/sites");
            }
        })
    }
    useEffect(() => {
        targetRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [rows]);
    return (
        <>
            <ScreenLoader isProcessing={isProcessing} processingMessage={`Processed ${processedCount}/${dataSize} rows...`} />
            <div className='space-y-4 p-4 bg-muted'>
                <header className="shrink-0 leading-none font-heading flex justify-between items-center sticky top-4 z-5 bg-background rounded-xl border gap-2 p-2 pl-4">
                    <p className="font-bold">Batch Upload Sites</p>
                    <Button type="submit" onClick={handleSubmit} size="lg" className="rounded-lg" disabled={isPending}>{isPending && <Loader2Icon className="animate-spin" />}Upload Sites</Button>
                </header>
                <main className='flex flex-col gap-4'>
                    <section className='grid grid-cols-2 gap-4'>
                        <div className='border rounded-xl bg-background'>
                            <header className="p-4 flex items-center gap-2 border-b">
                                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white shrink-0 mt-0.5">01</p>
                                <div className="flex flex-col pr-2">
                                    <p className="font-semibold text-primary">Site Owner Info</p>
                                    <p className="text-xs whitespace-nowrap">Assign the company that owns these sites.</p>
                                </div>
                            </header>
                            <main className='p-4'>
                                <CompanySelector defaultValue={companyID} onChange={setCompanyID} />
                            </main>
                        </div>
                        <div className='border rounded-xl bg-background'>
                            <header className="p-4 flex items-center gap-2 border-b">
                                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white shrink-0 mt-0.5">01</p>
                                <div className="flex flex-col pr-2">
                                    <p className="font-semibold text-primary">Site Import</p>
                                    <p className="text-xs whitespace-nowrap">Upload the completed sites template here.</p>
                                </div>
                                <Button type="button" onClick={() => {
                                    const link = document.createElement("a");
                                    link.href = "/batch_upload_template.xlsx";
                                    link.download = "sites-batch-upload.xlsx";
                                    link.click();
                                }} size="lg" className="rounded-lg ml-auto" variant="secondary">Excel Template <DownloadIcon size={14} /></Button>
                            </header>
                            <main className='p-4'>
                                <FileDropField onChange={processFile} />
                            </main>
                        </div>
                    </section>
                    <div className='min-h-0 border rounded-xl bg-background'>
                        <header className="p-4 flex items-center gap-2 border-b">
                            <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">03</p>
                            <div className="flex flex-col">
                                <p className="font-semibold text-primary">Data Review</p>
                                <p className="text-xs">Review the imported data and do modifications when needed.</p>
                            </div>
                        </header>
                        <main className=' min-h-0 p-4'>
                            {rows.length > 0 ?
                                <DataTable tableKey='batch-sites' columns={columns} data={rows} size={25} />
                                :
                                <div className='bg-muted p-4 rounded-lg text-muted-foreground flex items-center justify-center border-2 border-dashed select-none'>
                                    <p>Processed data will be displayed here.</p>
                                </div>
                            }
                        </main>
                    </div>
                </main>
                <footer ref={targetRef} className='opacity-0 select-none pointer-events-none h-0'>
                    end of file
                </footer>
            </div>
        </>
    )
}

export default SitesBatch