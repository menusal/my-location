import { BASEMAP } from "@deck.gl/carto";

export type BasemapId =
  | "POSITRON"
  | "DARK_MATTER"
  | "VOYAGER"
  | "POSITRON_NOLABELS"
  | "DARK_MATTER_NOLABELS"
  | "VOYAGER_NOLABELS";

export const BASEMAPS: Record<
  BasemapId,
  { id: BasemapId; label: string; style: string }
> = {
  POSITRON: { id: "POSITRON", label: "Positron", style: BASEMAP.POSITRON },
  DARK_MATTER: {
    id: "DARK_MATTER",
    label: "Dark Matter",
    style: BASEMAP.DARK_MATTER,
  },
  VOYAGER: { id: "VOYAGER", label: "Voyager", style: BASEMAP.VOYAGER },
  POSITRON_NOLABELS: {
    id: "POSITRON_NOLABELS",
    label: "Positron (no labels)",
    style: BASEMAP.POSITRON_NOLABELS,
  },
  DARK_MATTER_NOLABELS: {
    id: "DARK_MATTER_NOLABELS",
    label: "Dark Matter (no labels)",
    style: BASEMAP.DARK_MATTER_NOLABELS,
  },
  VOYAGER_NOLABELS: {
    id: "VOYAGER_NOLABELS",
    label: "Voyager (no labels)",
    style: BASEMAP.VOYAGER_NOLABELS,
  },
};

export const BASEMAP_OPTIONS: Array<{ id: BasemapId; label: string }> = [
  { id: "POSITRON", label: BASEMAPS.POSITRON.label },
  { id: "DARK_MATTER", label: BASEMAPS.DARK_MATTER.label },
  { id: "VOYAGER", label: BASEMAPS.VOYAGER.label },
  { id: "POSITRON_NOLABELS", label: BASEMAPS.POSITRON_NOLABELS.label },
  { id: "DARK_MATTER_NOLABELS", label: BASEMAPS.DARK_MATTER_NOLABELS.label },
  { id: "VOYAGER_NOLABELS", label: BASEMAPS.VOYAGER_NOLABELS.label },
];
