import {
  AppBar,
  Button,
  Dialog,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { ReactElement } from "react";
import type { LocationRecord } from "../types/location";
import "../styles/sheet.css";

type LocationsListDialogProps = {
  open: boolean;
  records: LocationRecord[];
  onClose: () => void;
  onSync: () => void;
  onSelect: (id: string) => void;
};

export const LocationsListDialog = ({
  open,
  records,
  onClose,
  onSync,
  onSelect,
}: LocationsListDialogProps) => {
  const handleSelect = (id: string) => () => {
    onSelect(id);
  };

  const listItems = records.reduce<ReactElement[]>((acc, record) => {
    acc.push(
      <ListItemButton
        key={record.id}
        onClick={handleSelect(record.id)}
        aria-label={`Open location ${record.name || "Unnamed"}`}
      >
        <ListItemText
          primary={record.name || "Unnamed"}
          secondary={record.description || " "}
        />
      </ListItemButton>
    );
    return acc;
  }, []);

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      aria-label="Locations list"
    >
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <IconButton
            edge="start"
            aria-label="Close locations list"
            onClick={onClose}
          >
            <CloseIcon />
          </IconButton>
          <Typography variant="h6" component="div" className="sheetTitle">
            Locations
          </Typography>
          <Button onClick={onSync} aria-label="Sync data">
            Sync
          </Button>
        </Toolbar>
      </AppBar>

      <List aria-label="Saved locations">{listItems}</List>
    </Dialog>
  );
};
