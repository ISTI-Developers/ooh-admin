import DataTable from "@/components/data-table";
import { useCompanies } from "@/hooks/use-companies"
import { columns } from "@/lib/columns/companies";

function API() {
    const { data: companies = [], } = useCompanies();
    return (
        <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
            <header className="shrink-0 leading-none font-heading">
                <p className="font-bold">Company Management</p>
                <p className="text-xs text-muted-foreground">
                    Manage company and its members
                </p>
            </header>
            <main className="min-h-0 flex-1">
                <DataTable tableKey="companies" columns={columns} data={companies} />
            </main>
        </div>
    )
}

export default API