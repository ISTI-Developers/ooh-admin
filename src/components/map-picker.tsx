import { AdvancedMarker, Map, Pin } from "@vis.gl/react-google-maps";
import { useEffect, useRef, useState } from "react";

export interface Coordinate {
    lat: number;
    lng: number;
}

interface MapPickerProps {
    value?: Coordinate;
    onValueChange: (value: Coordinate) => void;
}

const DEFAULT_CENTER: Coordinate = {
    lat: 14.5587,
    lng: 121.0039,
};

const samePosition = (a: Coordinate, b: Coordinate) =>
    Math.abs(a.lat - b.lat) < 0.0000001 &&
    Math.abs(a.lng - b.lng) < 0.0000001;

function MapPicker({ value, onValueChange }: MapPickerProps) {
    const [center, setCenter] = useState<Coordinate>(
        value ?? DEFAULT_CENTER,
    );

    const centerRef = useRef(center);
    const onChangeRef = useRef(onValueChange);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        onChangeRef.current = onValueChange;
    }, [onValueChange]);

    // Synchronize external changes, such as an address search.
    useEffect(() => {
        if (
            !value ||
            !Number.isFinite(value.lat) ||
            !Number.isFinite(value.lng) ||
            samePosition(value, centerRef.current)
        ) {
            return;
        }

        if (debounceRef.current !== null) {
            clearTimeout(debounceRef.current);
            debounceRef.current = null;
        }

        centerRef.current = value;
        setCenter(value);
    }, [value]);

    useEffect(() => {
        return () => {
            if (debounceRef.current !== null) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    function updatePosition(position: Coordinate) {
        centerRef.current = position;
        setCenter(position);

        if (debounceRef.current !== null) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            onChangeRef.current(position);
            debounceRef.current = null;
        }, 500);
    }

    return (
        <div className="relative isolate h-75 overflow-hidden rounded-lg">
            <Map
                mapId={import.meta.env.VITE_GOOGLE_MAPS_MAP_ID}
                style={{ width: "100%", height: "100%" }}
                center={center}
                defaultZoom={16}
                fullscreenControl={false}
                streetViewControl={false}
                onCenterChanged={(event) => {
                    updatePosition(event.detail.center);
                }}
            >
                <AdvancedMarker
                    position={center}
                    draggable
                    title="Drag the marker or move the map"
                    onDragEnd={(event) => {
                        if (!event.latLng) return;

                        updatePosition({
                            lat: event.latLng.lat(),
                            lng: event.latLng.lng(),
                        });
                    }}
                >
                    <Pin
                        background="#f69836"
                        borderColor="#fbfbfb"
                        glyphColor="#1e477d"
                    />
                </AdvancedMarker>
            </Map>
        </div>
    );
}

export default MapPicker;