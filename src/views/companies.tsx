import DataTable from "@/components/data-table";
import { useCompanies } from "@/hooks/use-companies"
import { columns } from "@/lib/columns/companies";
import AddCompanySheet from "@/layout/companies/company-add";
import { usePermission } from "@/hooks/use-roles";

function Companies() {
    const { data: companies = [], } = useCompanies();
    const { access } = usePermission(['add.company', 'delete.company'] as const);
    return (
        <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
            <header className="shrink-0 leading-none font-heading">
                <p className="font-bold">Company Management</p>
                <p className="text-xs text-muted-foreground">
                    Manage company and its members
                </p>
            </header>
            <main className="min-h-0 flex-1">
                <DataTable tableKey="companies" columns={columns.filter(col => {
                    return access["delete.company"] ? col : col.id !== "actions"
                })} data={companies}>
                    {access["add.company"] &&
                        <AddCompanySheet />
                    }
                </DataTable>
            </main>
        </div>
    )
}

export default Companies
