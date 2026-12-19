import DataTable from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { usePermission } from "@/hooks/use-roles";
import { useSites } from "@/hooks/use-sites"
import { columns } from "@/lib/columns/sites";
import { EllipsisVerticalIcon, FileInputIcon, MapPlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

function Sites() {
    const { access, isLoading } = usePermission('add.site');
    const { data = [] } = useSites();


    return (
        <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
            <header className="shrink-0 leading-none font-heading">
                <p className="font-bold">Sites Inventory Management</p>
                <p className="text-xs text-muted-foreground">
                    Manage site information, images and availability.
                </p>
            </header>

            <main className="min-h-0 flex-1">
                <DataTable
                    tableKey="sites"
                    columns={columns}
                    data={data}
                    size={100}
                >
                    {isLoading ? <Skeleton className="w-30 h-8" /> : access &&
                        <ButtonGroup>
                            <Button className="rounded-xl" asChild>
                                <Link to="./add">
                                    <MapPlusIcon />
                                    Add Site
                                </Link>
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button>
                                        <EllipsisVerticalIcon />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="rounded-xl w-full">
                                    <DropdownMenuItem asChild>
                                        <Link to="./batch" className="w-full">
                                            <FileInputIcon />
                                            <span className="whitespace-nowrap">Batch Upload Sites</span>
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </ButtonGroup>
                    }
                </DataTable>
            </main>
        </div>
    )
}

export default Sites