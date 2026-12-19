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
        key: "username",
        label: "Username",
        type: "text"
    },
    {
        key: "email_address",
        label: "Email Address",
        type: "email"
    }
]
function LoginInfoTab({ user }: { user: UserSchema }) {
    const { mutate: updateInfo } = useUpdateUser();
    const [isEditing, setIsEditing] = useState(false);
    const [loginInfo, setLoginInfo] = useState({
        username: "",
        email_address: "",
    })

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setLoginInfo(prev => {
            return {
                ...prev,
                [e.target.id]: e.target.value
            }
        })
    }
    const onEdit = () => {
        setLoginInfo({
            username: user.username,
            email_address: user.email_address,
        })
        setIsEditing(true)
    }

    const onSave = () => {
        updateInfo({
            account_id: user.account_id,
            data: loginInfo,
            table: "user_accounts"
        })
        setIsEditing(false);
    }
    return (
        <>
            {fieldMap.map(field => {
                return <div key={field.key}>
                    <Label htmlFor={field.key} className="text-xs text-muted-foreground">{field.label}</Label>
                    {isEditing ? <Input id={field.key} type={field.type} onChange={onChange} value={loginInfo[field.key as keyof typeof loginInfo]} /> :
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
                <Button type="button" onClick={onEdit} className="ml-auto bg-main/70" variant="secondary">Edit Login Info</Button>
            }
        </>
    )
}

export default LoginInfoTab