"use client";

import { Box } from "@mui/material";

import {
  useThemeContext,
} from "../../context/ThemeContext";

export default function AnimatedBackground() {

  const { mode } =
    useThemeContext();

  return (
    <>

      {/* MAIN BACKGROUND */}
      <Box
        sx={{
          position: "fixed",

          inset: 0,

          zIndex: -5,

          transition:
            "all 0.45s ease",

          background:
            mode === "dark"
              ? `
                radial-gradient(
                  circle at top left,
                  rgba(124,77,255,0.14),
                  transparent 30%
                ),

                radial-gradient(
                  circle at bottom right,
                  rgba(0,229,255,0.10),
                  transparent 30%
                ),

                linear-gradient(
                  135deg,
                  #020617 0%,
                  #07111f 45%,
                  #020617 100%
                )
              `
              : `
                radial-gradient(
                  circle at top left,
                  rgba(124,77,255,0.08),
                  transparent 30%
                ),

                radial-gradient(
                  circle at bottom right,
                  rgba(0,229,255,0.07),
                  transparent 30%
                ),

                linear-gradient(
                  135deg,
                  #f8fafc 0%,
                  #eef4ff 45%,
                  #f5fbff 100%
                )
              `,
        }}
      />

      {/* GRID OVERLAY */}
      <Box
        sx={{
          position: "fixed",

          inset: 0,

          zIndex: -4,

          opacity:
            mode === "dark"
              ? 0.04
              : 0.025,

          backgroundImage:
            mode === "dark"
              ? `
                linear-gradient(
                  rgba(255,255,255,0.08) 1px,
                  transparent 1px
                ),

                linear-gradient(
                  90deg,
                  rgba(255,255,255,0.08) 1px,
                  transparent 1px
                )
              `
              : `
                linear-gradient(
                  rgba(15,23,42,0.05) 1px,
                  transparent 1px
                ),

                linear-gradient(
                  90deg,
                  rgba(15,23,42,0.05) 1px,
                  transparent 1px
                )
              `,

          backgroundSize:
            "42px 42px",
        }}
      />

      {/* PURPLE GLOW */}
      <Box
        sx={{
          position: "fixed",

          width: 380,
          height: 380,

          borderRadius: "50%",

          background:
            mode === "dark"
              ? "rgba(124,77,255,0.22)"
              : "rgba(124,77,255,0.10)",

          filter: "blur(150px)",

          top: -120,
          left: -120,

          zIndex: -3,

          transition:
            "all 0.4s ease",
        }}
      />

      {/* CYAN GLOW */}
      <Box
        sx={{
          position: "fixed",

          width: 380,
          height: 380,

          borderRadius: "50%",

          background:
            mode === "dark"
              ? "rgba(0,229,255,0.16)"
              : "rgba(0,229,255,0.08)",

          filter: "blur(150px)",

          bottom: -120,
          right: -120,

          zIndex: -3,

          transition:
            "all 0.4s ease",
        }}
      />

    </>
  );
}