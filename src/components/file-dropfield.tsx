import { useRef, useState } from "react";
import { FileImage, FileSpreadsheet, Upload, X } from "lucide-react";
import { cn } from "cn";

type FileDropFieldProps = {
    type?: string,
    accept?: string;
    onChange?: (file: File | null) => void;
};


export function FileDropField({
    type = "xlsx",
    accept = ".xlsx,.xls",
    onChange,
}: FileDropFieldProps) {
    const extensionIconMap = new Map([
        ["xlsx", { icon: FileSpreadsheet, className: "text-green-600" }],
        ["image", { icon: FileImage, className: "text-primary" }]
    ])
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null)
    const [isDragging, setIsDragging] = useState(false);

    const handleFile = (selectedFile: File | null) => {
        setFile(selectedFile);
        onChange?.(selectedFile);

        if (selectedFile) {
            const url = URL.createObjectURL(selectedFile)
            setPreview(url)

            return () => {
                URL.revokeObjectURL(url)
            }
        }
    };

    const { icon: Icon, className } = extensionIconMap.get(type)!

    return (
        <div className="w-full">
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                className="sr-only"
                onChange={(event) =>
                    handleFile(event.target.files?.[0] ?? null)
                }
            />

            <label
                onClick={() => inputRef.current?.click()}
                onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setIsDragging(false);
                    handleFile(event.dataTransfer.files[0] ?? null);
                }}
                className={cn("flex flex-col cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors", isDragging
                    ? "border-primary bg-primary/10"
                    : "border-muted-foreground/60 hover:border-primary hover:bg-muted/20")}
            >
                {file ? (
                    <>
                        {type !== "image" && <Icon size={20} className={className} />}

                        {preview && <img src={preview}
                            alt="Preview"
                            className="h-64 w-full rounded-lg object-cover" />}

                        <span className="font-medium text-sm">{file.name}</span>

                        <span className="text-sm text-muted-foreground">
                            {(file.size / 1024).toFixed(1)} KB
                        </span>

                        <button
                            type="button"
                            className="inline-flex items-center gap-1 text-sm text-destructive"
                            onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                handleFile(null);

                                if (inputRef.current) {
                                    inputRef.current.value = "";
                                }
                            }}
                        >
                            <X className="size-4" />
                            Remove file
                        </button>
                    </>
                ) : (
                    <>
                        <Upload size={20} className="text-muted-foreground" />

                        <span className="font-medium leading-0 text-sm">
                            Click to select or drag a file here
                        </span>
                    </>
                )}
            </label>
        </div>
    );
}
