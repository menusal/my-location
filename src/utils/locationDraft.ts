import type { LngLat, LocationRecord } from "../types/location";

export type LocationDraft = {
  id?: string;
  name: string;
  description: string;
  position: LngLat;
};

export const createDraftFromRecord = (
  record: LocationRecord
): LocationDraft => {
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    position: record.position,
  };
};
