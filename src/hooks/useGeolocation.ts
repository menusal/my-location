import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";
import { useState } from "react";
import type { LngLat } from "../types/location";

type GeolocationApi = {
  getCurrentLocation: () => Promise<LngLat>;
  lastError: string | null;
};

const DEFAULT_LOCATION: LngLat = { longitude: -3.7038, latitude: 40.4168 }; // Madrid

const getWebLocation = async (): Promise<LngLat> => {
  if (!("geolocation" in navigator)) {
    return DEFAULT_LOCATION;
  }

  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      maximumAge: 30_000,
      timeout: 10_000,
    });
  });

  return {
    longitude: position.coords.longitude,
    latitude: position.coords.latitude,
  };
};

export const useGeolocation = (): GeolocationApi => {
  const [lastError, setLastError] = useState<string | null>(null);

  const getCurrentLocation = async (): Promise<LngLat> => {
    setLastError(null);

    try {
      if (Capacitor.isNativePlatform()) {
        const result = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
          maximumAge: 30_000,
          timeout: 10_000,
        });

        return {
          longitude: result.coords.longitude,
          latitude: result.coords.latitude,
        };
      }

      return await getWebLocation();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to get current location.";
      setLastError(message);
      return DEFAULT_LOCATION;
    }
  };

  return { getCurrentLocation, lastError };
};
