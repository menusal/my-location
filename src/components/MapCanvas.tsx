import { useMemo, useRef, useState } from "react";
import { DeckGL } from "@deck.gl/react";
import type { DeckGLRef } from "@deck.gl/react";
import type { MapViewState, PickingInfo } from "@deck.gl/core";
import { ScatterplotLayer } from "@deck.gl/layers";
import { ZoomWidget } from "@deck.gl/widgets";
import Map from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import type { BasemapId } from "../map/basemaps";
import { BASEMAPS } from "../map/basemaps";
import type { LngLat } from "../types/location";

type MarkerDatum = {
  id: "draft";
  position: LngLat;
};

type DragState = {
  isDraggingMarker: boolean;
};

type MapCanvasProps = {
  viewState: MapViewState;
  basemapId: BasemapId;
  markerPosition: LngLat | null;
  onViewStateChange: (next: MapViewState) => void;
  onMarkerPositionChange: (next: LngLat) => void;
};

export const MapCanvas = ({
  viewState,
  basemapId,
  markerPosition,
  onViewStateChange,
  onMarkerPositionChange,
}: MapCanvasProps) => {
  const deckRef = useRef<DeckGLRef | null>(null);
  const [dragState, setDragState] = useState<DragState>({
    isDraggingMarker: false,
  });

  const markerData = useMemo<MarkerDatum[]>(() => {
    if (!markerPosition) {
      return [];
    }

    return [{ id: "draft", position: markerPosition }];
  }, [markerPosition]);

  const layers = useMemo(() => {
    return [
      new ScatterplotLayer<MarkerDatum>({
        id: "draft-marker",
        data: markerData,
        pickable: true,
        radiusMinPixels: 10,
        radiusMaxPixels: 20,
        radiusScale: 1,
        opacity: 1,
        getRadius: () => 12,
        getPosition: (d) => [d.position.longitude, d.position.latitude],
        getFillColor: () => [0, 229, 255, 230],
        getLineColor: () => [255, 255, 255, 240],
        lineWidthMinPixels: 2,
        stroked: true,
        filled: true,
      }),
    ];
  }, [markerData]);

  const handleViewStateChange = (params: {
    viewState: MapViewState | Record<string, unknown>;
  }) => {
    const next = params.viewState as MapViewState;
    if (
      typeof next?.longitude !== "number" ||
      typeof next?.latitude !== "number" ||
      typeof next?.zoom !== "number"
    ) {
      return;
    }
    onViewStateChange(next);
  };

  const handleDragStart = (info: PickingInfo) => {
    if (!info.object) {
      return;
    }

    setDragState({ isDraggingMarker: true });
  };

  const handleDrag = (info: PickingInfo) => {
    if (!dragState.isDraggingMarker) {
      return;
    }

    if (typeof info.x !== "number" || typeof info.y !== "number") {
      return;
    }

    const deckInstance = deckRef.current?.deck ?? null;
    const viewports = deckInstance?.getViewports();
    const viewport = viewports && viewports.length > 0 ? viewports[0] : null;
    if (!viewport) {
      return;
    }

    const [longitude, latitude] = viewport.unproject([info.x, info.y]) as [
      longitude: number,
      latitude: number
    ];
    onMarkerPositionChange({ longitude, latitude });
  };

  const handleDragEnd = () => {
    setDragState({ isDraggingMarker: false });
  };

  const handleGetCursor = (info: {
    isDragging: boolean;
    isHovering: boolean;
  }) => {
    if (dragState.isDraggingMarker || info.isDragging) {
      return "grabbing";
    }
    if (info.isHovering) {
      return "grab";
    }
    return "grab";
  };

  const basemapStyle = BASEMAPS[basemapId].style;

  const widgets = useMemo(() => {
    // Same as the official docs: widgets: [new ZoomWidget()]
    return [new ZoomWidget()];
  }, []);

  return (
    <DeckGL
      ref={deckRef}
      width="100%"
      height="100%"
      viewState={viewState}
      deviceProps={{ createCanvasContext: { autoResize: false } }}
      controller={{ dragPan: !dragState.isDraggingMarker }}
      layers={layers}
      widgets={widgets}
      onViewStateChange={handleViewStateChange}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      getCursor={handleGetCursor}
    >
      <div className="maplibreMap">
        <Map
          reuseMaps
          mapLib={maplibregl}
          mapStyle={basemapStyle}
          longitude={viewState.longitude}
          latitude={viewState.latitude}
          zoom={viewState.zoom}
          bearing={viewState.bearing ?? 0}
          pitch={viewState.pitch ?? 0}
          interactive={false}
        />
      </div>
    </DeckGL>
  );
};
