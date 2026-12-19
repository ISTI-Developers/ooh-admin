import { useCompany } from '@/hooks/use-companies'
import type { DataTableFeatures } from '@/lib/features'
import type { UserPreview } from '@/lib/schema/users.schema'
import type { CellContext } from '@tanstack/react-table'

function CompanyCell(cell: CellContext<DataTableFeatures, UserPreview>) {
    const { data } = useCompany(cell.getValue() as string)
    return (
        <div>
            {data?.name ?? "Unassigned"}
        </div>
    )
}

export default CompanyCell