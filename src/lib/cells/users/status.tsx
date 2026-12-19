import { Badge } from '@/components/ui/badge'
import type { DataTableFeatures } from '@/lib/features'
import { getStatus } from '@/lib/functions/misc';
import type { UserPreview } from '@/lib/schema/users.schema'
import type { CellContext } from '@tanstack/react-table'


function StatusCell(cell: CellContext<DataTableFeatures, UserPreview>) {
    const status = cell.getValue() as number;
    const { label, className, icon: StatusIcon } = getStatus(status)
    return (
        <Badge className={className}><StatusIcon />{label}</Badge>
    )
}

export default StatusCell
