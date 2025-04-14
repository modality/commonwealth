import "./App.css";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Container } from "@mui/material";
import { ToolProvider } from "./context";
import Toolbar from "./features/Toolbar";
import CardDisplay from "./features/CardDisplay";

let theme = createTheme({
  palette: {
    primary: {
      main: "#000000",
    },
    secondary: {
      // main: "#000",
      main: "#675e46",
      // main: "#8a4712",
      // main: "#4e412f",
    },
    background: {
      // default: "#9c9177",
      default: "#4e412f",
      paper: "#d2c5a9",
    },
    text: {
      primary: "#000000",
      // secondary: "#ffffff",
      secondary: "#312a17DD",
      // secondary: "#8a4712",
    },
    error: {
      main: "#822816",
      light: "#9b5344",
      dark: "#5b1c0f",
    },
    warning: {
      main: "#F38B28",
      light: "#f5a253",
      dark: "#aa611c",
    },
    info: {
      main: "#4ec5fc",
      light: "#71d0fc",
      dark: "#3689b0",
    },
    success: {
      main: "#7F7A38",
      light: "#98945f",
      dark: "#585527",
    },
  },
  typography: {
    fontFamily: ['"RealmText"', "sans-serif"].join(","),
  },
});

theme = createTheme(theme, {
  typography: {
    subtitle1: {
      fontStyle: "italic",
    },
    h2: {
      fontFamily: "Realm, sans-serif",
    },
    overline: {
      fontFamily: "sans-serif",
      letterSpacing: "0.1em",
    },
    button: {
      fontFamily: "sans-serif",
      fontWeight: "bold",
      letterSpacing: "0.1em",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <ToolProvider>
        <Container
          maxWidth={false}
          sx={{
            padding: "1em",
          }}
        >
          <Toolbar />
          <CardDisplay />
        </Container>
      </ToolProvider>
    </ThemeProvider>
  );
}

export default App;
