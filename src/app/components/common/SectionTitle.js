"use client";

import {
  Typography,
  useTheme,
} from "@mui/material";

import {
  useThemeContext,
} from "../../context/ThemeContext";

export default function SectionTitle({
  children,
}) {

  const { mode } =
    useThemeContext();

  const theme = useTheme();

  return (

    <Typography
      variant="h3"

      sx={{

        fontWeight: 800,

        lineHeight: 1.15,

        letterSpacing: "-1px",

        marginBottom: 4,

        fontSize: {
          xs: "2rem",
          sm: "2.4rem",
          md: "3rem",
        },

        background:
          mode === "dark"
            ? `
              linear-gradient(
                135deg,
                #ffffff 0%,
                #cbd5e1 45%,
                #94a3b8 100%
              )
            `
            : `
              linear-gradient(
                135deg,
                #0f172a 0%,
                #334155 50%,
                #64748b 100%
              )
            `,

        WebkitBackgroundClip:
          "text",

        WebkitTextFillColor:
          "transparent",

        position: "relative",

        transition:
          "all 0.35s ease",

        textShadow:
          mode === "dark"
            ? "0 0 30px rgba(255,255,255,0.04)"
            : "0 0 20px rgba(15,23,42,0.04)",
      }}
    >
      {children}
    </Typography>
  );
}