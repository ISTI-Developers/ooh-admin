import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps"
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { geocodeAddress } from "@/lib/google";

interface AddressSearchProps {
    value: string;
    onSelect: (value: {
        latitude: number;
        longitude: number;
        address: string;
    }) => void;
}

function AddressSearch({ value, onSelect }: AddressSearchProps) {
    const map = useMap();
    const geocoding = useMapsLibrary("geocoding");

    const [query, setQuery] = useState(value ?? "");
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState("");

    const search = async () => {

        if (!geocoding || !map || !query.trim() || isSearching) {
            return;
        }

        setIsSearching(true);
        setError("");

        try {
            const result = await geocodeAddress(query.trim(), geocoding);

            if (!result) {
                setError("No matching address found.");
                return;
            }

        
            onSelect(result);
        } catch {
            setError("Could not find that address. Try a more specific location.");
        } finally {
            setIsSearching(false);
        }
    }
    return (
        <div>
            <div className="flex gap-2">
                <Input value={query} onChange={(e) => setQuery(e.target.value)} className="rounded-xl" />
                <Button type="button" disabled={!map || !geocoding || !query.trim() || isSearching} variant="outline" onClick={search} >{isSearching && <Loader2 className="animate-spin" />} Get Coordinates</Button>
            </div>
            {error && (
                <p role="alert" className="text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    )
}

export default AddressSearch