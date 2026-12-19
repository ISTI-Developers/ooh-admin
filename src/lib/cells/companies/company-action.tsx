import Alert from '@/components/dialog/alert';
import { Button } from '@/components/ui/button';
import { useUpdateCompany } from '@/hooks/use-companies';
import type { DataTableFeatures } from '@/lib/features'
import type { Company } from '@/lib/schema/company.schema'
import type { CellContext } from '@tanstack/react-table'
import { Trash2Icon } from 'lucide-react';

function ActionCell({ row }: CellContext<DataTableFeatures, Company>) {
    const company_id = row.original.company_id;
    const { mutate: removeCompany } = useUpdateCompany()
    const handleRemove = () => {
        removeCompany({
            company_id,
            data: {
                status: false,
            },
        })
    }
    return (
        <Alert title='Disable Company' description='Are you sure you want to disable this company? This will also affect the sites and the users associated with this company.' action={{
            label: "Disable",
            variant: "destructive",
            onClick: handleRemove
        }} asChild>
            <Button size="icon" variant="destructive">
                <Trash2Icon />
            </Button>
        </Alert>
    )
}

export default ActionCell