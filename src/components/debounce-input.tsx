/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const DebouncedInput = ({
    value,
    setValue,
    className,
}: {
    value: string,
    setValue: (value: string) => void;
    className?: string;
}) => {
    const { pathname } = useLocation();
    const [inputValue, setInputValue] = useState(value ?? ""); // Immediate input
    const [debouncedValue, setDebouncedValue] = useState(""); // Debounced value

    // Debounce logic
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(inputValue);
            localStorage.setItem(`search-${pathname}`, inputValue);
        }, 300); // Wait 500ms after user stops typing

        // Clear timeout if inputValue changes before 500ms
        return () => {
            clearTimeout(handler);
        };
    }, [inputValue, pathname]);

    // Optional: Do something when debouncedValue changes
    useEffect(() => {
        setValue(debouncedValue);
    }, [debouncedValue]);
    return (
        <Input
            value={inputValue}
            onChange={(event) => {
                setInputValue(String(event.target.value));
            }}
            tabIndex={-1}
            className={cn("w-full transition-all rounded-lg", className)}
        />
    );
};

export default DebouncedInput;
