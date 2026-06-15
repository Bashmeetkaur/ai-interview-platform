"use client";

import { Box } from "@mui/material";

import {
  useThemeContext,
} from "../../context/ThemeContext";

export default function PageContainer({
  children,
  sx,
}) {

  const { mode } =
    useThemeContext();

  return (

    <Box
      sx={{

        minHeight: "100vh",

        position: "relative",

        overflow: "hidden",

        paddingTop: {
          xs: "95px",
          md: "115px",
        },

        paddingBottom: {
          xs: 5,
          md: 8,
        },

        paddingLeft: {
          xs: 2,
          md: 5,
        },

        paddingRight: {
          xs: 2,
          md: 5,
        },

        transition:
          "all 0.35s ease",

        ...sx,
      }}
    >

      {/* TOP LEFT GLOW */}
      <Box
        sx={{
          position: "absolute",

          width: 420,
          height: 420,

          background:
            mode === "dark"
              ? "rgba(124,77,255,0.22)"
              : "rgba(124,77,255,0.10)",

          filter: "blur(150px)",

          top: -180,
          left: -180,

          zIndex: 0,

          borderRadius: "50%",
        }}
      />

      {/* TOP RIGHT GLOW */}
      <Box
        sx={{
          position: "absolute",

          width: 380,
          height: 380,

          background:
            mode === "dark"
              ? "rgba(0,229,255,0.15)"
              : "rgba(0,229,255,0.08)",

          filter: "blur(140px)",

          top: 120,
          right: -120,

          zIndex: 0,

          borderRadius: "50%",
        }}
      />

      {/* BOTTOM LEFT */}
      <Box
        sx={{
          position: "absolute",

          width: 320,
          height: 320,

          background:
            mode === "dark"
              ? "rgba(0,229,255,0.10)"
              : "rgba(0,229,255,0.05)",

          filter: "blur(130px)",

          bottom: -120,
          left: -100,

          zIndex: 0,

          borderRadius: "50%",
        }}
      />

      {/* BOTTOM RIGHT */}
      <Box
        sx={{
          position: "absolute",

          width: 360,
          height: 360,

          background:
            mode === "dark"
              ? "rgba(124,77,255,0.14)"
              : "rgba(124,77,255,0.08)",

          filter: "blur(150px)",

          bottom: -150,
          right: -120,

          zIndex: 0,

          borderRadius: "50%",
        }}
      />

      {/* GRID OVERLAY */}
      <Box
        sx={{
          position: "absolute",

          inset: 0,

          backgroundImage:
            mode === "dark"
              ? `
                linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
              `
              : `
                linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)
              `,

          backgroundSize:
            "40px 40px",

          zIndex: 0,

          maskImage:
            "radial-gradient(circle at center, black 40%, transparent 100%)",
        }}
      />

      {/* CONTENT WRAPPER */}
      <Box
        sx={{
          position: "relative",

          zIndex: 2,

          width: "100%",

          maxWidth: "1600px",

          margin: "0 auto",
        }}
      >
        {children}
      </Box>

    </Box>
  );
}