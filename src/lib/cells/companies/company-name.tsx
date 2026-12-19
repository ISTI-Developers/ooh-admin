import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCompanyMembers } from "@/hooks/use-users";
import type { DataTableFeatures } from "@/lib/features"
import type { Company } from "@/lib/schema/company.schema"
import type { CellContext } from "@tanstack/react-table"
import { useState } from "react";
import { Link } from "react-router-dom";


type CompanyFieldMap = {
    key: keyof Company
    label: string
    type?: HTMLInputElement['type']
}

const fieldMap: CompanyFieldMap[] = [
    {
        key: "name",
        label: "Company Name",
        type: "text"
    },
    {
        key: "address",
        label: "Address",
        type: "text"
    },
    {
        key: "email_address",
        label: "Email Address",
        type: "email"
    },
    {
        key: "telephone",
        label: "Telephone Number",
        type: "tel"
    },

]


function CompanyNameCell({ row }: CellContext<DataTableFeatures, Company>) {
    const company = row.original;
    const { data: members = [] } = useCompanyMembers(company.company_id)
    const [open, setOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [companyInfo, setCompanyInfo] = useState({
        address: "",
        email_address: "",
        name: "",
        telephone: "",
    });

    const onSave = () => { }
    const onEdit = () => {
        setCompanyInfo({
            address: company.address,
            email_address: company.email_address,
            name: company.name,
            telephone: company.telephone
        })
        setIsEditing(true)
    }

    return (
        <div className="flex gap-4 items-center">
            <div className="p-3 bg-main/20 rounded-xl font-semibold text-main border border-main/40">{company.code}</div>
            <div role="button" onClick={() => setOpen(true)} className="underline decoration-transparent hover:decoration-primary">
                <p className="capitalize font-semibold tracking-wide">{company.name}</p>
                <p className="text-muted-foreground text-xs">{company.email_address}</p>
            </div>
            <Sheet open={open} onOpenChange={setOpen}>
                <SheetContent className="lg:max-w-md!">
                    <SheetHeader>
                        <SheetTitle>Company Information</SheetTitle>
                        <SheetDescription>Manage company information of {company.name}.</SheetDescription>
                    </SheetHeader>
                    <main className="px-6 flex flex-col gap-4">
                        {fieldMap.map(field => {
                            return <div key={field.key}>
                                <Label htmlFor={field.key} className="text-xs text-muted-foreground">{field.label}</Label>
                                {isEditing ? <Input id={field.key} type={field.type} value={companyInfo[field.key as keyof typeof companyInfo]} /> : <p>{company[field.key]}</p>}
                            </div>
                        })}
                        {!isEditing &&
                            <div>
                                <Label className="text-xs text-muted-foreground">Members</Label>
                                {members.length ?
                                    <Link to={`/companies?c=${company.company_id}`} className="underline">{members.length} assigned members</Link>
                                    : <p>No assigned members yet</p>}
                            </div>}
                        {isEditing ?
                            <div className="ml-auto flex gap-2">
                                <Button type="button" onClick={() => setIsEditing(false)} variant="ghost">Cancel</Button>
                                <Button type="button" onClick={onSave}>Save Changes</Button>
                            </div>
                            :
                            <Button type="button" onClick={onEdit} className="ml-auto bg-main/70" variant="secondary">Edit Info</Button>
                        }
                    </main>
                </SheetContent>
            </Sheet>
        </div>
    )
}

export default CompanyNameCell