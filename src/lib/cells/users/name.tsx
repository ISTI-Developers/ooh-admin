import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { DataTableFeatures } from '@/lib/features'
import type { UserPreview } from '@/lib/schema/users.schema'
import type { CellContext } from '@tanstack/react-table'

interface NameCellProps {
    cell: CellContext<DataTableFeatures, UserPreview>
    onSelect: (account_id: string) => void;
}

function NameCell({ cell, onSelect }: NameCellProps) {
    const user = cell.row.original;
    const name = cell.getValue() as string;

    return (
        <div role='button' onClick={() => onSelect(user.account_id)} className='flex items-center gap-2 hover:underline hover:cursor-pointer'>
            <Avatar>
                <AvatarFallback>{`${user.first_name.charAt(0)}${user.last_name.charAt(0)}`}</AvatarFallback>
            </Avatar>
            <p className='font-semibold'>{name}</p>
        </div>
    )
}

export default NameCell