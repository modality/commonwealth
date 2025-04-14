import bg from "../assets/pcd.png";
import { AppBar, Button, Stack, Typography } from "@mui/material";
import { useToolContext } from "../context";

export default function Toolbar() {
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

  return (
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
        <Button variant="contained" color="secondary" onClick={generateEnemies}>
          Enemies
        </Button>
        <Button variant="contained" color="secondary" onClick={generateNPC}>
          NPC
        </Button>
        <Button variant="contained" color="secondary" onClick={generateHolding}>
          Holding
        </Button>
        <Button variant="contained" color="error" onClick={clearState}>
          Clear All
        </Button>
      </Stack>
    </AppBar>
  );
}
