/// <reference types="google.maps" />

export interface GeocodeResult {
  latitude: number
  longitude: number
  address: string
}

export async function geocodeAddress(
  address: string,
  geocoding: google.maps.GeocodingLibrary
): Promise<GeocodeResult | null> {
  if (!address.trim()) return null

  const geocoder = new geocoding.Geocoder()

  const { results } = await geocoder.geocode({
    address: address.trim(),
    componentRestrictions: {
      country: "PH",
    },
  })

  const result = results[0]

  if (!result) return null

  const location = result.geometry.location

  return {
    latitude: location.lat(),
    longitude: location.lng(),
    address: result.formatted_address,
  }
}
export interface ReverseGeocodeResult {
  address: string
  placeId: string
}

export const getAddressFromLatLng = async (
  geocoder: google.maps.Geocoder,
  latitude: number,
  longitude: number
): Promise<ReverseGeocodeResult | null> => {
  try {
    const response = await geocoder.geocode({
      location: {
        lat: latitude,
        lng: longitude,
      },
    })

    const result = response.results[0]

    if (!result) {
      return null
    }

    return {
      address: result.formatted_address,
      placeId: result.place_id,
    }
  } catch (error) {
    console.error("Reverse geocoding failed:", error)
    return null
  }
}
