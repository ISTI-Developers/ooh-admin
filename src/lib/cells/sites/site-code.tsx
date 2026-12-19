import { FileDropField } from "@/components/file-dropfield";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSiteThumbnail, useUploadFile } from "@/hooks/use-uploads";
import type { DataTableFeatures } from "@/lib/features"
import type { Site } from "@/lib/schema/sites.schema"
import type { CellContext } from "@tanstack/react-table"
import { ArrowUpRight, ImageUpIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function SiteCodeCell({ row }: CellContext<DataTableFeatures, Site>) {
    const site = row.original;
    const { mutate: uploadFile, isPending } = useUploadFile();
    const { data } = useSiteThumbnail(site.site_id);

    const [file, setFile] = useState<File | null>(null)
    const [open, setOpen] = useState(false)

    const handleImageUpload = async () => {
        if (!file) return;

        const uploadData = {
            prefix: "sites",
            site_code: site.site_code,
            site_id: site.site_id,
            file
        }
        uploadFile(uploadData, {
            onSuccess: () => {
                setFile(null);
                setOpen(false);
            }
        })
    };

    return (
        <div className="flex gap-4 items-center">
            {data?.thumbnail &&
                <img
                    src={data.thumbnail}
                    alt={`${site.site_code} thumbnail`}
                    className=" h-14 w-20 rounded-lg object-cover"
                    loading="lazy"
                />}
            {!data?.thumbnail &&
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger className="p-4 h-14 w-20 flex items-center justify-center shrink-0 border rounded-xl bg-muted">
                        <ImageUpIcon
                            size={16}
                            className="text-muted-foreground"
                        />
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{site.site_code}</DialogTitle>
                            <DialogDescription>Upload image up to 5MB only.</DialogDescription>
                        </DialogHeader>
                        <main aria-disabled={isPending} className="aria-disabled:opacity-60 aria-disabled:pointer-events-none">
                            <FileDropField type="image" accept="image/webp, image/png, image/jpg, image/jpeg" onChange={setFile} />
                        </main>
                        <DialogFooter>
                            <Button type="reset" variant="ghost" disabled={isPending}>Cancel</Button>
                            <Button type="button" onClick={handleImageUpload} disabled={isPending}>{isPending && <Loader2 className="animate-spin" />}Upload Image</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            }
            <div>
                <Link to={`./${site.site_code}`} className="group font-semibold flex items-center gap-1 hover:underline">
                    {site.site_code}
                    <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-all" />
                </Link>
                <p className="text-xs italic uppercase whitespace-break-spaces">{`Facing ${site.board_facing}`}</p>
            </div>
        </div>
    )
}

export default SiteCodeCell