import type { ReactElement } from "react";
import type { SelectChangeEvent } from "@mui/material";
import {
  Fab,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MenuIcon from "@mui/icons-material/Menu";
import type { BasemapId } from "../map/basemaps";
import { BASEMAP_OPTIONS } from "../map/basemaps";

type FloatingControlsProps = {
  basemapId: BasemapId;
  onAddLocation: () => void;
  onOpenLocations: () => void;
  onBasemapChange: (next: BasemapId) => void;
};

export const FloatingControls = ({
  basemapId,
  onAddLocation,
  onOpenLocations,
  onBasemapChange,
}: FloatingControlsProps) => {
  const handleBasemapChange = (event: SelectChangeEvent) => {
    onBasemapChange(event.target.value as BasemapId);
  };

  const basemapItems = BASEMAP_OPTIONS.reduce<ReactElement[]>((acc, option) => {
    acc.push(
      <MenuItem
        key={option.id}
        value={option.id}
        aria-label={`Basemap ${option.label}`}
      >
        {option.label}
      </MenuItem>
    );
    return acc;
  }, []);

  return (
    <div className="floatingControls" aria-label="Floating controls">
      <div className="topRightCluster">
        <Paper elevation={3}>
          <FormControl size="small" fullWidth>
            <InputLabel id="basemap-select-label">Basemap</InputLabel>
            <Select
              labelId="basemap-select-label"
              value={basemapId}
              label="Basemap"
              onChange={handleBasemapChange}
              aria-label="Basemap select"
            >
              {basemapItems}
            </Select>
          </FormControl>
        </Paper>
      </div>

      <div className="fabLeftContainer">
        <Fab
          color="primary"
          aria-label="Open locations list"
          variant="circular"
          onClick={onOpenLocations}
        >
          <MenuIcon />
        </Fab>
      </div>

      <div className="fabRightContainer">
        <Fab
          color="secondary"
          aria-label="Add location"
          variant="circular"
          onClick={onAddLocation}
        >
          <AddIcon />
        </Fab>
      </div>
    </div>
  );
};
