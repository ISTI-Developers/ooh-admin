import Alert from "@/components/dialog/alert";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { usePermission } from "@/hooks/use-roles";
import type { DataTableFeatures } from "@/lib/features"
import type { Site } from "@/lib/schema/sites.schema"
import type { CellContext } from "@tanstack/react-table"
import { EllipsisVerticalIcon } from "lucide-react";
import { Link } from "react-router-dom";

function SiteActionsCell({ row }: CellContext<DataTableFeatures, Site>) {
    const site = row.original;
    const { access, isLoading } = usePermission(['edit.site', 'delete.site'] as const)
    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost">
                        <EllipsisVerticalIcon />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {isLoading ? <Skeleton className="w-full h-7" /> : access['edit.site'] &&
                        <DropdownMenuItem asChild>
                            <Link to={`./${site.site_code}/edit`}>
                                Edit
                            </Link>
                        </DropdownMenuItem>
                    }
                    {isLoading ? <Skeleton className="w-full h-7" /> : access['edit.site'] &&
                        <Alert
                            title={`Deactivate Site ${site.site_code}`}
                            description="Are you sure you want to deactivate this site? This will be hidden to the public until you re-activate it."
                            action={{ variant: "destructive", label: "Deactivate" }}
                            asChild
                        >
                            <DropdownMenuItem variant="destructive" onSelect={(e) => e.preventDefault()}>Deactivate</DropdownMenuItem>
                        </Alert>
                    }
                    {isLoading ? <Skeleton className="w-full h-7" /> : access['edit.site'] &&
                        <Alert
                            title={`Delete Site ${site.site_code}`}
                            description="Are you sure you want to delete this site? This action cannot be undone."
                            action={{ variant: "destructive", label: "Delete" }}
                            asChild
                        >
                            <DropdownMenuItem variant="destructive" onSelect={(e) => e.preventDefault()}>Delete</DropdownMenuItem>
                        </Alert>
                    }
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}

export default SiteActionsCell