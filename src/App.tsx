import { useMemo, useState } from "react";
import type { MapViewState } from "@deck.gl/core";
import { MapCanvas } from "./components/MapCanvas";
import { FloatingControls } from "./components/FloatingControls";
import { LocationFormSheet } from "./components/LocationFormSheet";
import { LocationsListDialog } from "./components/LocationsListDialog";
import { useGeolocation } from "./hooks/useGeolocation";
import { useLocationsStorage } from "./hooks/useLocationsStorage";
import type { BasemapId } from "./map/basemaps";
import type { EditorMode, SheetState } from "./types/location";
import type { LocationDraft } from "./utils/locationDraft";
import { createDraftFromRecord } from "./utils/locationDraft";
import { createId } from "./utils/id";

const INITIAL_VIEW_STATE: MapViewState = {
  longitude: -3.7038,
  latitude: 40.4168,
  zoom: 15,
  bearing: 0,
  pitch: 0,
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const centerViewStateOn = (
  prev: MapViewState,
  next: { longitude: number; latitude: number }
): MapViewState => {
  return {
    ...prev,
    longitude: next.longitude,
    latitude: next.latitude,
    zoom: clamp(Math.max(prev.zoom, 16), 2, 22),
  };
};

const App = () => {
  const { records, getById, upsert } = useLocationsStorage();
  const { getCurrentLocation } = useGeolocation();

  const [viewState, setViewState] = useState<MapViewState>(INITIAL_VIEW_STATE);
  const [basemapId, setBasemapId] = useState<BasemapId>("POSITRON");

  const [mode, setMode] = useState<EditorMode>("idle");
  const [sheetState, setSheetState] = useState<SheetState>("closed");
  const [draft, setDraft] = useState<LocationDraft | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  const [isLocationsOpen, setIsLocationsOpen] = useState(false);

  const markerPosition = draft ? draft.position : null;

  const bottomSheetClassName = useMemo(() => {
    const base = "bottomSheetArea";
    if (sheetState === "half") {
      return `${base} bottomSheetAreaHalf`;
    }
    if (sheetState === "full") {
      return `${base} bottomSheetAreaFull`;
    }
    return base;
  }, [sheetState]);

  const handleViewStateChange = (next: MapViewState) => {
    setViewState(next);
  };

  const handleMarkerPositionChange = (next: {
    longitude: number;
    latitude: number;
  }) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      return { ...prev, position: next };
    });
  };

  const handleOpenLocations = () => {
    setIsLocationsOpen(true);
  };

  const handleCloseLocations = () => {
    setIsLocationsOpen(false);
  };

  const handleSync = () => {
    alert("Uploading data...");
  };

  const handleCloseSheet = () => {
    setMode("idle");
    setSheetState("closed");
    setDraft(null);
    setNameError(null);
  };

  const handleToggleExpand = () => {
    setSheetState((prev) => (prev === "full" ? "half" : "full"));
  };

  const handleAddLocation = async () => {
    const location = await getCurrentLocation();

    setDraft({
      name: "",
      description: "",
      position: location,
    });
    setNameError(null);
    setMode("add");
    setSheetState("half");
    setViewState((prev) => centerViewStateOn(prev, location));
  };

  const handleSelectLocation = (id: string) => {
    const record = getById(id);
    if (!record) {
      return;
    }

    setIsLocationsOpen(false);
    setDraft(createDraftFromRecord(record));
    setNameError(null);
    setMode("edit");
    setSheetState("half");
    setViewState((prev) => centerViewStateOn(prev, record.position));
  };

  const handleNameChange = (next: string) => {
    setNameError(null);
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      return { ...prev, name: next };
    });
  };

  const handleDescriptionChange = (next: string) => {
    setDraft((prev) => {
      if (!prev) {
        return prev;
      }
      return { ...prev, description: next };
    });
  };

  const handleSave = () => {
    if (!draft) {
      return;
    }

    const trimmedName = draft.name.trim();
    if (!trimmedName) {
      setNameError("Name is required.");
      return;
    }

    const now = new Date().toISOString();
    const id = draft.id ?? createId();
    const existing = getById(id);

    upsert({
      id,
      name: trimmedName,
      description: draft.description,
      position: draft.position,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    });

    handleCloseSheet();
  };

  const handleBasemapChange = (next: BasemapId) => {
    setBasemapId(next);
  };

  return (
    <div className="appRoot" aria-label="My location">
      <div className="mapArea" aria-label="Map">
        <MapCanvas
          viewState={viewState}
          basemapId={basemapId}
          onViewStateChange={handleViewStateChange}
          markerPosition={markerPosition}
          onMarkerPositionChange={handleMarkerPositionChange}
        />

        <FloatingControls
          basemapId={basemapId}
          onAddLocation={handleAddLocation}
          onOpenLocations={handleOpenLocations}
          onBasemapChange={handleBasemapChange}
        />
      </div>

      <div className={bottomSheetClassName}>
        <LocationFormSheet
          mode={mode}
          sheetState={sheetState}
          draft={draft}
          nameError={nameError}
          onClose={handleCloseSheet}
          onToggleExpand={handleToggleExpand}
          onNameChange={handleNameChange}
          onDescriptionChange={handleDescriptionChange}
          onSave={handleSave}
        />
      </div>

      <LocationsListDialog
        open={isLocationsOpen}
        records={records}
        onClose={handleCloseLocations}
        onSync={handleSync}
        onSelect={handleSelectLocation}
      />
    </div>
  );
};

export default App;
