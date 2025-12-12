export type LngLat = {
  longitude: number;
  latitude: number;
};

export type LocationRecord = {
  id: string;
  name: string;
  description: string;
  position: LngLat;
  createdAt: string;
  updatedAt: string;
};

export type EditorMode = 'idle' | 'add' | 'edit';

export type SheetState = 'closed' | 'half' | 'full';


