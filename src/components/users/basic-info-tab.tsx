import type { UserSchema } from "@/lib/schema/users.schema"
import { Label } from "../ui/label"
import { Button } from "../ui/button"
import { useState, type ChangeEvent } from "react"
import { Input } from "../ui/input"
import { useUpdateUser } from "@/hooks/use-users"

interface FieldMap {
    key: keyof UserSchema,
    label: string,
    type: string
}
const fieldMap: FieldMap[] = [
    {
        key: "first_name",
        label: "First Name",
        type: "text"
    },
    {
        key: "last_name",
        label: "Last Name",
        type: "text"
    },
    {
        key: "phone",
        label: "Contact Number",
        type: "tel"
    },
]
function BasicInfoTab({ user }: { user: UserSchema }) {
    const { mutate: updateInfo } = useUpdateUser();
    const [isEditing, setIsEditing] = useState(false);
    const [basicInfo, setBasicInfo] = useState({
        first_name: "",
        last_name: "",
        phone: "",
    })

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBasicInfo(prev => {
            return {
                ...prev,
                [e.target.id]: e.target.value
            }
        })
    }
    const onEdit = () => {
        setBasicInfo({
            first_name: user.first_name,
            last_name: user.last_name,
            phone: user.phone as string
        })
        setIsEditing(true)
    }

    const onSave = () => {
        updateInfo({
            account_id: user.account_id,
            data: basicInfo,
            table: "user_information"
        })
        setIsEditing(false);
    }
    return (
        <>
            {fieldMap.map(field => {
                return <div key={field.key}>
                    <Label htmlFor={field.key} className="text-xs text-muted-foreground">{field.label}</Label>
                    {isEditing ? <Input id={field.key} type={field.type} onChange={onChange} value={basicInfo[field.key as keyof typeof basicInfo]} /> :
                        <p className="font-medium">{user[field.key]}</p>
                    }
                </div>
            })}
            {isEditing ?
                <div className="ml-auto flex gap-2">
                    <Button type="button" onClick={() => setIsEditing(false)} variant="ghost">Cancel</Button>
                    <Button type="button" onClick={onSave}>Save Changes</Button>
                </div>
                :
                <Button type="button" onClick={onEdit} className="ml-auto bg-main/70" variant="secondary">Edit Basic Info</Button>
            }
        </>
    )
}

export default BasicInfoTab