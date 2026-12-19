import { useRole } from '@/hooks/use-roles'
import type { DataTableFeatures } from '@/lib/features'
import type { UserPreview } from '@/lib/schema/users.schema'
import type { CellContext } from '@tanstack/react-table'

function RoleCell(cell: CellContext<DataTableFeatures, UserPreview>) {
    const { data } = useRole(cell.getValue() as string)
    return (
        <div>
            {data?.name}
        </div>
    )
}

export default RoleCell