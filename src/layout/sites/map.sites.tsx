import Detail from "@/components/detail";
import type { Site } from "@/lib/schema/sites.schema"
import { AdvancedMarker, Map, Pin } from "@vis.gl/react-google-maps";

function MapInformation({ site }: { site: Site }) {
    return (
        <div className="bg-white rounded-xl border">
            <header className="p-4 flex items-center gap-2 border-b">
                <p className="size-8 bg-primary text-sm font-black flex items-center justify-center rounded-lg text-white">03</p>
                <div className="flex flex-col">
                    <p className="font-semibold text-primary">Map Information</p>
                </div>
            </header>
            <main className="flex flex-col p-4 pt-0">
                <Detail label="Address" value={site.address} className="text-xs" />
                <Detail label="Coordinates" value={`${site.latitude}, ${site.longitude}`} className="text-xs" />
                <div className="h-75 isolate pt-4">
                    <Map
                        mapId={import.meta.env.VITE_GOOGLE_MAPS_MAP_ID}
                        style={{ width: "100%", height: "100%" }}
                        center={{ lat: Number(site.latitude), lng: Number(site.longitude) }}
                        defaultZoom={18}
                        mapTypeControl={false}
                        fullscreenControl={false}
                        streetViewControl={false}
                    >
                        <AdvancedMarker
                            position={{ lat: Number(site.latitude), lng: Number(site.longitude) }}
                            draggable
                            title="Drag the marker or move the map"
                        >
                            <Pin
                                background="#f69836"
                                borderColor="#fbfbfb"
                                glyphColor="#1e477d"
                            />
                        </AdvancedMarker>
                    </Map>
                </div>
            </main>
        </div>
    )
}

export default MapInformation