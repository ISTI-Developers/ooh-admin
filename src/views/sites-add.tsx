import AddressSearch from "@/components/address-search";
import MapPicker from "@/components/map-picker";
import InputNumber from "@/components/number-input";
import AreaSelector from "@/components/select/area-selector";
import CitySelector from "@/components/select/city-selector";
import CompanySelector from "@/components/select/company-selector";
import DivisionSelector from "@/components/select/division-selector";
import TypeSelector from "@/components/select/type-selector";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useArea, useCity, useDivision } from "@/hooks/use-locations";
import { useAddSite, useSiteCode } from "@/hooks/use-sites";
import { defaultSite, siteFormSchema } from "@/lib/schema/sites.schema";
import { useForm, useSelector } from "@tanstack/react-form";
import { InfoIcon, Loader2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SitesAdd() {
    const navigate = useNavigate();
    const { mutate: addSite, isPending } = useAddSite();
    const form = useForm({
        defaultValues: defaultSite,
        validators: {
            onSubmit: siteFormSchema
        },
        onSubmit: ({ value }) => {
            if (!region || !city || !area) return;
            addSite({ ...value, site_code: siteCode, region: region.division_name, city: city.city_name, area: area.area }, {
                onSuccess: () => {
                    form.reset(defaultSite);
                    navigate("/sites", { replace: true })
                    return;
                }
            });
        }
    });

    const companyID = useSelector(
        form.store,
        (state) => state.values.company_id
    )

    const divisionID = useSelector(
        form.store,
        (state) => state.values.region
    )

    const cityID = useSelector(
        form.store,
        (state) => state.values.city
    )

    const areaID = useSelector(
        form.store,
        (state) => state.values.area
    )
    const region = useDivision(divisionID);
    const city = useCity(divisionID, cityID)
    const area = useArea(cityID, areaID)

    const siteCode = useSiteCode(
        companyID,
        divisionID!,
        cityID!,
        areaID!
    )
    return (
        <ScrollArea className="h-full min-h-0 overflow-y-auto">
            <div className="flex h-full min-h-0 flex-col gap-4 bg-muted px-6 py-4 pb-6">
                <header className="shrink-0 leading-none font-heading flex justify-between items-center sticky top-4 z-5 bg-background rounded-xl border gap-0 p-2 pl-4">
                    <p className="font-bold">Add Site</p>
                    <Button type="submit" onClick={() => form.handleSubmit()} size="lg" className="rounded-lg ml-auto" disabled={isPending}>{isPending && <Loader2Icon className="animate-spin" />}Upload Site</Button>
                </header>
                <form onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }} className="grid lg:grid-cols-2 gap-4 items-start">
                    <div className="grid gap-4">
                        <FieldGroup className="bg-background rounded-xl border gap-0">
                            <header className="p-4 flex items-center gap-2 border-b">
                                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">01</p>
                                <div className="flex flex-col">
                                    <FieldTitle className="font-semibold text-primary">Site Classification</FieldTitle>
                                    <FieldDescription className="text-xs">Set the site's classifications and owner.</FieldDescription>
                                </div>
                            </header>
                            <div className="grid lg:grid-cols-2 p-4 gap-2">
                                <form.Field name="region" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Division</FieldLabel>
                                        <DivisionSelector onChange={(value) => {
                                            field.handleChange(value ?? null)

                                            form.setFieldValue("city", null);
                                            form.setFieldValue("area", null)
                                        }} />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Subscribe selector={(state) => state.values.region}>
                                    {(divisionID) => (
                                        <form.Field name="city" children={(field) => {
                                            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                            return <Field data-invalid={isInvalid} className="aria-disabled:opacity-50 aria-disabled:pointer-events-none" aria-disabled={!divisionID}>
                                                <FieldLabel htmlFor={field.name}>City</FieldLabel>
                                                <CitySelector division_id={divisionID} onChange={(value) => {
                                                    field.handleChange(value);
                                                    form.setFieldValue("area", null)
                                                }} />
                                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                            </Field>
                                        }} />
                                    )}
                                </form.Subscribe>
                                <form.Subscribe selector={(state) => state.values.city}>
                                    {(cityID) => (
                                        <form.Field name="area" children={(field) => {
                                            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                            return <Field data-invalid={isInvalid} className="aria-disabled:opacity-50 aria-disabled:pointer-events-none" aria-disabled={!cityID}>
                                                <FieldLabel htmlFor={field.name}>Area</FieldLabel>
                                                <AreaSelector city_id={cityID} onChange={(value) => {
                                                    if (value) {
                                                        field.handleChange(value);
                                                    }
                                                }} />
                                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                            </Field>
                                        }} />
                                    )}
                                </form.Subscribe>
                                <form.Field name="type">
                                    {(field) => {
                                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                        return <Field data-invalid={isInvalid}>
                                            <FieldLabel htmlFor={field.name}>Type</FieldLabel>
                                            <TypeSelector onChange={(value) => {
                                                if (value) {
                                                    field.handleChange(value);
                                                }
                                            }} />
                                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                        </Field>
                                    }}
                                </form.Field>
                                <form.Field name="company_id">
                                    {(field) => {
                                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                        return <Field data-invalid={isInvalid} className="col-[1/3]">
                                            <FieldLabel htmlFor={field.name}>Owner</FieldLabel>
                                            <CompanySelector onChange={(value) => {
                                                if (value) {
                                                    field.handleChange(value);
                                                }
                                            }} />
                                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                        </Field>
                                    }}
                                </form.Field>
                            </div>
                        </FieldGroup>
                        <FieldGroup className="bg-background rounded-xl border gap-0">
                            <header className="p-4 flex items-center gap-2 border-b">
                                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">02</p>
                                <div className="flex flex-col">
                                    <FieldTitle className="font-semibold text-primary">Board Specifications</FieldTitle>
                                    <FieldDescription className="text-xs">Describe the board's orientation and viewing details.</FieldDescription>
                                </div>
                            </header>
                            <div className="grid lg:grid-cols-2 p-4 gap-2">
                                <form.Field name="board_facing" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Board Facing
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <InfoIcon size={16} />
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    Board Facing is where the billboard face is oriented toward.
                                                </TooltipContent>
                                            </Tooltip> </FieldLabel>
                                        <Input value={field.state.value} className="rounded-lg" onChange={e => field.handleChange(e.target.value)} placeholder="Eg: Facing Makati" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="bound" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Bound
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <InfoIcon size={16} />
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    Bound is the direction of travel of the audience/traffic that sees it.
                                                </TooltipContent>
                                            </Tooltip>
                                        </FieldLabel>
                                        <Input value={field.state.value ?? ""} className="rounded-lg" onChange={e => field.handleChange(e.target.value)} placeholder="Eg: From Makati to BGC" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="size" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Size (H x W)
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <InfoIcon size={16} />
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    The measurement of the board in Imperial System
                                                </TooltipContent>
                                            </Tooltip>
                                        </FieldLabel>
                                        <Input value={field.state.value ?? ""} className="rounded-lg" onChange={e => field.handleChange(e.target.value)} placeholder="Eg: 30ft x 50ft" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="ideal_view" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>

                                        <FieldLabel htmlFor={field.name}>Ideal View
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <InfoIcon size={16} />
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    Google Street View link showing the ideal viewing angle of the billboard.
                                                </TooltipContent>
                                            </Tooltip>
                                        </FieldLabel>
                                        <Input value={field.state.value ?? ""} className="rounded-lg" onChange={e => field.handleChange(e.target.value)} placeholder="Eg: https://maps.app.goo.gl/3RQXnkwpZmL4LpkL9" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                            </div>
                        </FieldGroup>
                        <FieldGroup className="bg-background rounded-xl border gap-0">
                            <header className="p-4 flex items-center gap-2 border-b">
                                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">03</p>
                                <div className="flex flex-col">
                                    <FieldTitle className="font-semibold text-primary">Rates and Numbers</FieldTitle>
                                    <FieldDescription className="text-xs">Add pricing and audience context when available</FieldDescription>
                                </div>
                            </header>
                            <div className="grid lg:grid-cols-2 p-4 gap-2">
                                <form.Field name="srp" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid} className="col-[1/3]">
                                        <FieldLabel htmlFor={field.name}>SRP</FieldLabel>
                                        <InputNumber id={field.name} value={field.state.value} onChange={(e) => field.handleChange(Number(e.target.value))} placeholder="Eg: 50,000" parentClassName="rounded-lg" inputStyle="currency" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="traffic_count" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Traffic Count</FieldLabel>
                                        <InputNumber id={field.name} value={field.state.value} onChange={(e) => field.handleChange(Number(e.target.value))} placeholder="Eg: 415,294" parentClassName="rounded-lg" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="vicinity_population" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Vicinity Population</FieldLabel>
                                        <InputNumber id={field.name} value={field.state.value} onChange={(e) => field.handleChange(Number(e.target.value))} placeholder="Eg: 674,236" parentClassName="rounded-lg" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                            </div>
                        </FieldGroup>
                    </div>
                    <aside className="grid gap-4">
                        <FieldGroup className="bg-background rounded-xl border gap-0">
                            <header className="p-4 flex items-center gap-2 border-b">
                                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">04</p>
                                <div className="flex flex-col">
                                    <FieldTitle className="font-semibold text-primary">Site Coordinates</FieldTitle>
                                    <FieldDescription className="text-xs">Set the site's precise coordinates using the map pin below</FieldDescription>
                                </div>
                            </header>
                            <div className="grid lg:grid-cols-2 p-4 gap-2">
                                <form.Field name="address" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid} className="col-[1/3]">
                                        <FieldLabel htmlFor={field.name}>Full Address</FieldLabel>
                                        <AddressSearch value={field.state.value ?? ""} onSelect={(value) => {
                                            field.handleChange(value.address);
                                            form.setFieldValue("latitude", value.latitude);
                                            form.setFieldValue("longitude", value.longitude);
                                        }} />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="latitude" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Latitude</FieldLabel>
                                        <InputNumber id={field.name} value={field.state.value} onChange={(e) => field.handleChange(Number(e.target.value))} placeholder="Eg: 14.554729" parentClassName="rounded-lg" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Field name="longitude" children={(field) => {
                                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                    return <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Longitude</FieldLabel>
                                        <InputNumber id={field.name} value={field.state.value} onChange={(e) => field.handleChange(Number(e.target.value))} placeholder="Eg: 121.003902" parentClassName="rounded-lg" />
                                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                    </Field>
                                }} />
                                <form.Subscribe selector={(state) => [state.values.latitude, state.values.longitude] as const}>
                                    {([lat, lng]) => (
                                        <form.Field name="address" children={(field) => {
                                            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

                                            return <Field data-invalid={isInvalid} className="col-[1/3]">
                                                <FieldLabel className="flex items-start">Click <kbd className="border p-1 px-2 text-xs rounded-lg font-heading whitespace-nowrap">Get Coordinates</kbd> or drag the pin to get the coordinates and of your billboard site.</FieldLabel>

                                                <MapPicker value={{ lat, lng }} onValueChange={(value) => {
                                                    form.setFieldValue("latitude", value.lat);
                                                    form.setFieldValue("longitude", value.lng);
                                                }} />
                                                {isInvalid && <FieldError errors={field.state.meta.errors} />}
                                            </Field>
                                        }} />
                                    )}
                                </form.Subscribe>
                            </div>
                        </FieldGroup>
                    </aside>
                </form>
            </div >
        </ScrollArea >
    )
}

export default SitesAdd