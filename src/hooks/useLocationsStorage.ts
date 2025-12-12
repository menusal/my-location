import { useMemo, useState } from 'react';
import type { LocationRecord } from '../types/location';

const STORAGE_KEY = 'my-location.records.v1';

type LocationsStorageApi = {
  records: LocationRecord[];
  getById: (id: string) => LocationRecord | undefined;
  upsert: (record: LocationRecord) => void;
};

const loadRecordsFromLocalStorage = (): LocationRecord[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed as LocationRecord[];
  } catch {
    return [];
  }
};

const persistRecordsToLocalStorage = (records: LocationRecord[]) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
};

export const useLocationsStorage = (): LocationsStorageApi => {
  const [records, setRecords] = useState<LocationRecord[]>(() => loadRecordsFromLocalStorage());

  const getById = useMemo(() => {
    return (id: string) => records.find((r) => r.id === id);
  }, [records]);

  const upsert = (record: LocationRecord) => {
    setRecords((prev) => {
      const reduced = prev.reduce<{
        next: LocationRecord[];
        found: boolean;
      }>(
        (acc, current) => {
          if (current.id !== record.id) {
            acc.next.push(current);
            return acc;
          }

          acc.next.push(record);
          acc.found = true;
          return acc;
        },
        { next: [], found: false },
      );

      const nextRecords = reduced.found ? reduced.next : [...reduced.next, record];
      persistRecordsToLocalStorage(nextRecords);
      return nextRecords;
    });
  };

  return { records, getById, upsert };
};


