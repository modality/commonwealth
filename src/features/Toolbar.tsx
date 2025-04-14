import { useState } from "react";
import {
  AppBar,
  Button,
  IconButton,
  Stack,
  Typography,
  Dialog,
  DialogContent,
  DialogContentText,
} from "@mui/material";
import { Palette } from "@mui/icons-material";
import { useToolContext } from "../context";
import bg from "../assets/pc4.jpg";

export default function Toolbar() {
  const [open, setOpen] = useState(false);
  const { dispatch } = useToolContext();
  const generateCharacter = () => {
    dispatch({ type: "addCharacter" });
  };
  const generateEnemies = () => {
    dispatch({ type: "addEnemies" });
  };
  const generateNPC = () => {
    dispatch({ type: "addNPC" });
  };
  const generateHolding = () => {
    dispatch({ type: "addHolding" });
  };

  const clearState = () => {
    dispatch({ type: "clearState" });
  };

  const openArtCredit = () => {
    setOpen(true);
  };
  const closeArtCredit = () => {
    setOpen(false);
  };

  return (
    <>
      <AppBar
        className="appbar"
        sx={{
          // background: "#000000",
          // background: "none",
          backgroundImage: `url(${bg})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          // backgroundBlendMode: "hard-light",
          // filter: "contrast(1.5)",
        }}
        elevation={0}
      >
        <Typography
          variant="h2"
          align="center"
          sx={{ color: "info.main", textShadow: "1px 1px 2px black" }}
        >
          COMMONWEALTH
        </Typography>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "center",
          }}
        >
          <Typography
            variant="button"
            sx={{ color: "white", alignContent: "center" }}
          >
            Generate:
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            onClick={generateCharacter}
          >
            Character
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={generateEnemies}
          >
            Enemies
          </Button>
          <Button variant="contained" color="secondary" onClick={generateNPC}>
            NPC
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={generateHolding}
          >
            Holding
          </Button>
          <Button variant="contained" color="error" onClick={clearState}>
            Clear All
          </Button>
          <IconButton color="secondary" onClick={openArtCredit}>
            <Palette />
          </IconButton>
        </Stack>
      </AppBar>
      <Dialog open={open} onClose={closeArtCredit}>
        <DialogContent sx={{ backgroundColor: "error.light" }}>
          <DialogContentText>
            Photo by{" "}
            <a href="https://unsplash.com/@pawel_czerwinski?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
              Pawel Czerwinski
            </a>{" "}
            on{" "}
            <a href="https://unsplash.com/photos/multicolored-abstract-painting-IXgSpDrxsgM?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
              Unsplash
            </a>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  );
}
