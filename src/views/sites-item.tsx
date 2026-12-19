import ImageGallery from "@/components/image-gallery";
import Loader from "@/components/loader";
import ScreenLoader from "@/components/screen-loader";
import { Button } from "@/components/ui/button";
import { useSite } from "@/hooks/use-sites";
import { useSiteFiles } from "@/hooks/use-uploads";
import SiteAddressInformation from "@/layout/sites/address.sites";
import MapInformation from "@/layout/sites/map.sites";
import SiteSpecifications from "@/layout/sites/specifications.sites";
import { ArrowUpRight, ImageUpIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom"

function SiteItem() {
    const params = useParams();
    const { data: site } = useSite(params.id);
    const { data: files, isLoading } = useSiteFiles(site?.site_id);

    return (

        <div>
            <ScreenLoader isProcessing={site === undefined} processingMessage="Fetching site information..." />
            {site &&
                <>
                    <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
                        <header className="flex items-center justify-between">
                            <p className="font-bold">{site.site_code} <span className="font-normal">| Site Information</span></p>
                            <Button variant="outline" className="rounded-lg" asChild>
                                <Link to={`./edit`} className="flex items-center">Edit Site <ArrowUpRight size={20} /></Link>
                            </Button>
                        </header>
                        <section className="grid grid-cols-2 gap-4">
                            <ImageGallery site_id={site.site_id} site_code={site.site_code} className="h-full">
                                {files?.[0].url ?
                                    <img src={files?.[0].url} alt="" className="w-full aspect-video lg:aspect-auto xl:aspect-video border object-cover object-center rounded-xl" />
                                    : isLoading ? <Loader className="p-4 rounded-lg w-full aspect-video bg-zinc-200" /> : <div className="bg-zinc-200 border w-full h-full rounded-lg flex items-center justify-center text-muted-foreground"><ImageUpIcon /></div>}
                            </ImageGallery>
                            <SiteAddressInformation site={site} />
                        </section>
                        <section className="grid grid-cols-2 gap-4">
                            <SiteSpecifications site={site} />
                            <MapInformation site={site} />
                        </section>
                    </div>
                </>}
        </div>
    )
}

export default SiteItem
