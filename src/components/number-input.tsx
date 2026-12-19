import { forwardRef, useEffect, useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group";
import { PhilippinePesoIcon } from "lucide-react";
import { cn } from "cn";

type InputNumberProps = {
    inputStyle?: "default" | "currency",
    parentClassName?: string;
}
const InputNumber = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & InputNumberProps>(({ value, onChange, parentClassName, inputStyle = "default", ...props }, ref) => {
    const [display, setDisplay] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/,/g, "");

        if (!/^\d*\.?\d*$/.test(raw)) return;

        const [integer, decimal] = raw.split(".");

        const formatted =
            integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
            (decimal !== undefined ? `.${decimal}` : "");

        setDisplay(formatted);

        onChange?.({
            ...e,
            target: {
                ...e.target,
                id: props.id,
                value: raw,
            },
        } as ChangeEvent<HTMLInputElement>);
    };

    useEffect(() => {
        if (value == null || value === "") {
            setDisplay("");
            return;
        }

        const raw = String(value).replace(/,/g, "");

        if (!/^\d*\.?\d*$/.test(raw)) return;

        const [integer, decimal] = raw.split(".");

        const formatted =
            integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
            (decimal !== undefined ? `.${decimal}` : "");

        setDisplay(formatted);
    }, [value]);

    return (
        <InputGroup className={cn("px-1.5", parentClassName)}>
            {inputStyle === "currency" &&
                <InputGroupAddon className='px-0'>
                    <PhilippinePesoIcon className='size-4' />
                </InputGroupAddon>
            }
            <InputGroupInput
                {...props}
                id={props.id}
                value={display}
                onChange={handleChange}
                inputMode="decimal"
                className='pl-1'
                ref={ref}
            />
        </InputGroup>
    )
})

InputNumber.displayName = "InputNumber";

export default InputNumber