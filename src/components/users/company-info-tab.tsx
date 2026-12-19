import { useState } from 'react'
import { Label } from '../ui/label'
import type { UserSchema } from '@/lib/schema/users.schema'
import { Button } from '../ui/button'
import CompanySelector from '../select/company-selector'
import { Input } from '../ui/input'
import { useCompany } from '@/hooks/use-companies'
import Loader from '../loader'
import { useUpdateUser } from '@/hooks/use-users'

function CompanyInfoTab({ user }: { user: UserSchema }) {
    const { data: company, isLoading } = useCompany(user.company_id ?? undefined);
    const { mutate: updateInfo } = useUpdateUser();
    const [isEditing, setIsEditing] = useState(false)
    const [companyInfo, setCompanyInfo] = useState<{ company_id?: string; position?: string }>({
        company_id: undefined,
        position: undefined
    });

    const onEdit = () => {
        setCompanyInfo({
            company_id: user.company_id || undefined,
            position: user.position
        })
        setIsEditing(true);
    }
    const onSave = () => {
        updateInfo({
            account_id: user.account_id,
            data: companyInfo,
            table: "user_information"
        })
        setIsEditing(false);
    }
    return (
        <>
            <div>
                <Label className="text-xs text-muted-foreground">Company</Label>
                {isEditing ?
                    <CompanySelector defaultValue={companyInfo.company_id} onChange={(value) => setCompanyInfo(prev => {
                        return {
                            ...prev,
                            company_id: value
                        }
                    })} /> :
                    (!company && isLoading) ? <Loader className='w-full h-6 rounded-lg' /> :
                        <p className="font-medium">{company?.name ?? "---"}</p>
                }
            </div>
            <div>
                <Label className="text-xs text-muted-foreground">Position</Label>
                {isEditing ?
                    <Input value={companyInfo.position} className='rounded-lg' onChange={(e) => setCompanyInfo(prev => {
                        return {
                            ...prev,
                            position: e.target.value
                        }
                    })} />
                    :
                    <p className="font-medium">{user.position ?? "---"}</p>
                }
            </div>
            {isEditing ?
                <div className="ml-auto flex gap-2">
                    <Button type="button" onClick={() => setIsEditing(false)} variant="ghost">Cancel</Button>
                    <Button type="button" onClick={onSave}>Save Changes</Button>
                </div>
                :
                <Button type="button" onClick={onEdit} className="ml-auto bg-main/70" variant="secondary">Edit Company Info</Button>
            }
        </>
    )
}

export default CompanyInfoTab