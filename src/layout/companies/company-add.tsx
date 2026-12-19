import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { companyFormSchema, type CompanyForm } from "@/lib/schema/company.schema"
import { useForm } from "@tanstack/react-form"
import { Building2Icon } from "lucide-react"
import { useState } from "react"

const defaultValues: CompanyForm = {
    name: "",
    code: "",
    address: "",
    email_address: "",
    telephone: "",
}

function AddCompanySheet() {
    const [open, setOpen] = useState(false)
    const form = useForm({
        defaultValues,
        validators: { onSubmit: companyFormSchema },
        onSubmit: () => {},
    })

    const closeSheet = () => {
        form.reset(defaultValues)
        setOpen(false)
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button><Building2Icon />Add Company</Button>
            </SheetTrigger>
            {open && <div className="fixed bg-black/10 backdrop-blur w-full h-full top-0 left-0 z-30 pointer-events-auto transition-all" onClick={() => setOpen(false)} />}
            <SheetContent className="rounded-l-2xl lg:max-w-lg! overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Add Company</SheetTitle>
                    <SheetDescription>Enter the company details to add it to the directory.</SheetDescription>
                </SheetHeader>
                <form onSubmit={(event) => { event.preventDefault(); form.handleSubmit() }} className="px-6 pb-6">
                    <FieldGroup className="gap-4">
                        <Field>
                            <FieldLabel htmlFor="company-name">Company name</FieldLabel>
                            <form.Field name="name">{(field) => <>
                                <Input id="company-name" autoComplete="organization" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />
                                {field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}
                            </>}</form.Field>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="company-code">Company code</FieldLabel>
                            <form.Field name="code">{(field) => <>
                                <Input id="company-code" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />
                                {field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}
                            </>}</form.Field>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="company-address">Address</FieldLabel>
                            <form.Field name="address">{(field) => <>
                                <Input id="company-address" autoComplete="street-address" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />
                                {field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}
                            </>}</form.Field>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="company-email">Email address</FieldLabel>
                            <form.Field name="email_address">{(field) => <>
                                <Input id="company-email" type="email" autoComplete="email" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />
                                {field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}
                            </>}</form.Field>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="company-telephone">Telephone number</FieldLabel>
                            <form.Field name="telephone">{(field) => <>
                                <Input id="company-telephone" type="tel" autoComplete="tel" value={field.state.value} onBlur={field.handleBlur} onChange={(event) => field.handleChange(event.target.value)} />
                                {field.state.meta.errors.length > 0 && <FieldError errors={field.state.meta.errors} />}
                            </>}</form.Field>
                        </Field>
                        <div className="flex justify-end gap-2 pt-2">
                            <Button type="button" variant="outline" onClick={closeSheet}>Cancel</Button>
                            <Button type="submit">Create company</Button>
                        </div>
                    </FieldGroup>
                </form>
            </SheetContent>
        </Sheet>
    )
}

export default AddCompanySheet
