"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  createTheme,
  ThemeProvider,
} from "@mui/material/styles";

const ThemeContext =
  createContext();

export const useThemeContext =
  () => useContext(
    ThemeContext
  );

export default function
ThemeContextProvider({
  children,
}) {

  const [mode, setMode] =
    useState("dark");

  // LOAD SAVED THEME
  useEffect(() => {

    const savedTheme =
      localStorage.getItem(
        "themeMode"
      );

    if (savedTheme) {

      setMode(savedTheme);

      document.body.classList.remove(
        "dark",
        "light"
      );

      document.body.classList.add(
        savedTheme);
    }

  }, []);

  // TOGGLE THEME
  const toggleTheme = () => {

    const newMode =
      mode === "dark"
        ? "light"
        : "dark";

    setMode(newMode);

    localStorage.setItem(
      "themeMode",
      newMode
    );

    document.body.classList.remove(
      "dark",
      "light"
    );

    document.body.classList.add(
      newMode
    );
  };

  // THEME
  const theme = useMemo(
    () =>
      createTheme({

        palette: {

          mode,

          // PRIMARY
          primary: {
            main:
              mode === "dark"
                ? "#00e5ff"
                : "#2563eb",
          },

          // SECONDARY
          secondary: {
            main:
              mode === "dark"
                ? "#7c4dff"
                : "#7c3aed",
          },

          // BACKGROUNDS
          background: {

            default:
              mode === "dark"
                ? "#020617"
                : "#f3f7fb",

            paper:
              mode === "dark"
                ? "#0f172a"
                : "rgba(255,255,255,0.75)",
          },

          // TEXT
          text: {

            primary:
              mode === "dark"
                ? "#f8fafc"
                : "#0f172a",

            secondary:
              mode === "dark"
                ? "#94a3b8"
                : "#475569",
          },

          // CUSTOM COLORS
          custom: {

            cardBg:
              mode === "dark"
                ? "rgba(15,23,42,0.72)"
                : "rgba(255,255,255,0.72)",

            border:
              mode === "dark"
                ? "rgba(255,255,255,0.08)"
                : "rgba(15,23,42,0.08)",

            glow:
              mode === "dark"
                ? "rgba(0,229,255,0.18)"
                : "rgba(37,99,235,0.12)",

            navbar:
              mode === "dark"
                ? "rgba(2,6,23,0.7)"
                : "rgba(255,255,255,0.7)",

            gradient:
              mode === "dark"
                ? "linear-gradient(135deg,#7c4dff,#00e5ff)"
                : "linear-gradient(135deg,#6366f1,#3b82f6)",
          },
        },

        typography: {

          fontFamily:
            `"Inter", sans-serif`,

          h1: {
            fontWeight: 800,
          },

          h2: {
            fontWeight: 800,
          },

          h3: {
            fontWeight: 700,
          },

          button: {
            textTransform: "none",
            fontWeight: 700,
          },
        },

        shape: {
          borderRadius: 20,
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggleTheme,
      }}
    >
      <ThemeProvider
        theme={theme}
      >
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}