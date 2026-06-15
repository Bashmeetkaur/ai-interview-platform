"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#7c4dff",
    },

    secondary: {
      main: "#00e5ff",
    },

    background: {
      default: "#0f172a",
      paper: "rgba(255,255,255,0.05)",
    },

    text: {
      primary: "#ffffff",
      secondary: "#94a3b8",
    },
  },

  typography: {
    fontFamily: "'Inter', sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 16,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(12px)",
          background:
            "rgba(255,255,255,0.05)",

          border:
            "1px solid rgba(255,255,255,0.08)",

          boxShadow:
            "0 8px 32px rgba(0,0,0,0.3)",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 20px",
        },
      },
    },
  },
});

export default theme;