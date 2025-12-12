import type { ChangeEvent } from "react";
import {
  AppBar,
  Button,
  IconButton,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import CloseFullscreenIcon from "@mui/icons-material/CloseFullscreen";
import type { EditorMode, SheetState } from "../types/location";
import type { LocationDraft } from "../utils/locationDraft";
import "../styles/sheet.css";

type LocationFormSheetProps = {
  mode: EditorMode;
  sheetState: SheetState;
  draft: LocationDraft | null;
  nameError: string | null;
  onClose: () => void;
  onToggleExpand: () => void;
  onNameChange: (next: string) => void;
  onDescriptionChange: (next: string) => void;
  onSave: () => void;
};

export const LocationFormSheet = ({
  mode,
  sheetState,
  draft,
  nameError,
  onClose,
  onToggleExpand,
  onNameChange,
  onDescriptionChange,
  onSave,
}: LocationFormSheetProps) => {
  if (sheetState === "closed" || mode === "idle" || !draft) {
    return null;
  }

  const title = mode === "add" ? "Add location" : "Edit location";
  const expandLabel = sheetState === "full" ? "Collapse form" : "Expand form";

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    onNameChange(event.target.value);
  };

  const handleDescriptionChange = (event: ChangeEvent<HTMLInputElement>) => {
    onDescriptionChange(event.target.value);
  };

  return (
    <div className="sheetRoot" aria-label="Location form">
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="div" className="sheetTitle">
            {title}
          </Typography>
          <IconButton
            aria-label={expandLabel}
            edge="end"
            onClick={onToggleExpand}
          >
            {sheetState === "full" ? (
              <CloseFullscreenIcon />
            ) : (
              <OpenInFullIcon />
            )}
          </IconButton>
          <IconButton aria-label="Close form" edge="end" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <div className="sheetContent">
        <TextField
          label="Name"
          value={draft.name}
          onChange={handleNameChange}
          error={Boolean(nameError)}
          helperText={nameError ?? " "}
          inputProps={{ "aria-label": "Location name" }}
          fullWidth
        />

        <TextField
          label="Description"
          value={draft.description}
          onChange={handleDescriptionChange}
          inputProps={{ "aria-label": "Location description" }}
          multiline
          minRows={4}
          fullWidth
        />
      </div>

      <div className="sheetFooter">
        <Button
          fullWidth
          size="large"
          variant="contained"
          onClick={onSave}
          aria-label="Save location"
        >
          Save
        </Button>
      </div>
    </div>
  );
};
