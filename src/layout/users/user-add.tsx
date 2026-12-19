import CompanySelector from "@/components/select/company-selector"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAddUser } from "@/hooks/use-users"
import { useRoles } from "@/hooks/use-roles"
import { userForm, type UserFormSchema } from "@/lib/schema/users.schema"
import { useForm } from "@tanstack/react-form"
import { UserPlus2Icon } from "lucide-react"
import { useEffect, useState } from "react"

const defaultValues: UserFormSchema = {
    first_name: "",
    last_name: "",
    email_address: "",
    phone: "",
    position: "",
    company_id: null,
    role_id: "",
}

function AddUserSheet() {
    const [open, setOpen] = useState(false)
    const [companyAssigned, setCompanyAssigned] = useState(false)
    const { data: roles = [], isLoading: rolesLoading } = useRoles()
    const { mutate: addUser, isPending } = useAddUser()
    const guestRole = roles.find((role) => role.name.toLowerCase() === "guest")

    const form = useForm({
        defaultValues,
        validators: { onSubmit: userForm },
        onSubmit: ({ value }) => {
            addUser(value, {
                onSuccess: () => {
                    form.reset(defaultValues)
                    setCompanyAssigned(false)
                    setOpen(false)
                },
            })
        },
    })

    useEffect(() => {
        if (guestRole && !form.state.values.role_id) {
            form.setFieldValue("role_id", guestRole.role_id)
        }
    }, [form, guestRole])

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button><UserPlus2Icon />Add User</Button>
            </SheetTrigger>
            {open && <div className="fixed bg-black/10 backdrop-blur w-full h-full top-0 left-0 z-30 pointer-events-auto transition-all" onClick={() => setOpen(false)} />}
            <SheetContent className="rounded-l-2xl lg:max-w-lg! overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Add User</SheetTitle>
                    <SheetDescription>Create a new user account and grant access to the platform.</SheetDescription>
                </SheetHeader>
                <form onSubmit={(event) => { event.preventDefault(); form.handleSubmit() }} className="px-6 pb-6">
                    <FieldGroup className="gap-4">
                        <div className="grid grid-cols-2 gap-3">
                            <Field>
                                <FieldLabel htmlFor="first_name">First name</FieldLabel>
                                <form.Field name="first_name">{(field) => <><Input id="first_name" autoComplete="given-name" value={field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} />{field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}</>}</form.Field>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="last_name">Last name</FieldLabel>
                                <form.Field name="last_name">{(field) => <><Input id="last_name" autoComplete="family-name" value={field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} />{field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}</>}</form.Field>
                            </Field>
                        </div>
                        <Field>
                            <FieldLabel htmlFor="email_address">Email</FieldLabel>
                            <form.Field name="email_address">{(field) => <><Input id="email_address" type="email" autoComplete="email" value={field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} />{field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}</>}</form.Field>
                        </Field>
                        <div className="grid grid-cols-2 gap-3">
                            <Field>
                                <FieldLabel htmlFor="phone">Phone  {userForm.shape.phone.safeParse(undefined) && (
                                    <span className="text-muted-foreground">(optional)</span>
                                )}</FieldLabel>
                                <form.Field name="phone">{(field) => <Input id="phone" type="tel" value={field.state.value ?? ""} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} />}</form.Field>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="position">Position {userForm.shape.phone.safeParse(undefined) && (
                                    <span className="text-muted-foreground">(optional)</span>
                                )}</FieldLabel>
                                <form.Field name="position">{(field) => <Input id="position" value={field.state.value ?? ""} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} />}</form.Field>
                            </Field>
                        </div>
                        <Field>
                            <FieldLabel>Company</FieldLabel>
                            <form.Field name="company_id">{(field) => <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Checkbox checked={companyAssigned} onCheckedChange={(checked) => {
                                        const assigned = checked === true
                                        setCompanyAssigned(assigned)
                                        if (!assigned) field.handleChange("")
                                    }} />
                                    Assign this user to a company
                                </label>
                                {companyAssigned && <CompanySelector key={field.state.value || "company-selector"} defaultValue={field.state.value ?? undefined} onChange={(value) => field.handleChange(value ?? "")} />}
                            </div>}</form.Field>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="role_id">Role</FieldLabel>
                            <form.Field name="role_id">{(field) => <>
                                <Select value={field.state.value} onValueChange={field.handleChange} disabled={rolesLoading}>
                                    <SelectTrigger id="role_id" className="w-full"><SelectValue placeholder={rolesLoading ? "Loading roles..." : "Select a role"} /></SelectTrigger>
                                    <SelectContent>{roles.map((role) => <SelectItem key={role.role_id} value={role.role_id}>{role.name}</SelectItem>)}</SelectContent>
                                </Select>
                                {field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}
                            </>}</form.Field>
                        </Field>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button type="button" variant="outline" onClick={() => { form.reset(defaultValues); setCompanyAssigned(false); setOpen(false) }}>Cancel</Button>
                            <Button type="submit" disabled={isPending || rolesLoading || !guestRole}>{isPending ? "Creating..." : "Create user"}</Button>
                        </div>
                    </FieldGroup>
                </form>
            </SheetContent>
        </Sheet>
    )
}

export default AddUserSheet
