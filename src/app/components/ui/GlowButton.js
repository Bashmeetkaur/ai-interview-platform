"use client";

import {
  Button,
  Box,
  useTheme,
} from "@mui/material";

import {
  motion,
} from "framer-motion";

import {
  useThemeContext,
} from "../../context/ThemeContext";

export default function GlowButton({

  children,
  sx,
  ...props
}) {

  const { mode } =
    useThemeContext();

  const theme =
    useTheme();

  return (

    <motion.div

      whileTap={{
        scale: 0.97,
      }}

      whileHover={{
        scale: 1.02,
      }}
    >

      <Button

        variant="contained"

        {...props}

        sx={{

          position: "relative",

          overflow: "hidden",

          background:
            mode === "dark"
              ? `
                linear-gradient(
                  135deg,
                  #7c4dff 0%,
                  #3b82f6 45%,
                  #00e5ff 100%
                )
              `
              : `
                linear-gradient(
                  135deg,
                  #8b5cf6 0%,
                  #6366f1 45%,
                  #06b6d4 100%
                )
              `,

          color:
            mode === "dark"
              ? "#ffffff"
              : "#ffffff",

          padding:
            "14px 30px",

          borderRadius: "18px",

          fontWeight: 700,

          fontSize: "1rem",

          letterSpacing: "0.3px",

          textTransform: "none",

          backdropFilter:
            "blur(18px)",

          border:
            mode === "dark"
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(255,255,255,0.45)",

          boxShadow:
            mode === "dark"
              ? `
                0 10px 30px rgba(124,77,255,0.35),
                0 0 30px rgba(0,229,255,0.12)
              `
              : `
                0 8px 24px rgba(99,102,241,0.18),
                0 0 18px rgba(6,182,212,0.08)
              `,

          transition:
            "all 0.35s ease",

          "&::before": {

            content: '""',

            position: "absolute",

            top: 0,
            left: "-120%",

            width: "120%",
            height: "100%",

            background:
              `
              linear-gradient(
                90deg,
                transparent,
                rgba(255,255,255,0.22),
                transparent
              )
              `,

            transition:
              "0.7s",
          },

          "&:hover::before": {
            left: "120%",
          },

          "&:hover": {

            transform:
              "translateY(-2px)",

            background:
              mode === "dark"
                ? `
                  linear-gradient(
                    135deg,
                    #6d28d9 0%,
                    #2563eb 45%,
                    #06b6d4 100%
                  )
                `
                : `
                  linear-gradient(
                    135deg,
                    #7c3aed 0%,
                    #4f46e5 45%,
                    #0891b2 100%
                  )
                `,

            boxShadow:
              mode === "dark"
                ? `
                  0 15px 40px rgba(0,229,255,0.22),
                  0 0 50px rgba(124,77,255,0.35)
                `
                : `
                  0 12px 28px rgba(99,102,241,0.22),
                  0 0 28px rgba(6,182,212,0.10)
                `,
          },

          "&:active": {
            transform:
              "scale(0.98)",
          },

          ...sx,
        }}
      >

        {/* INNER GLOW */}
        <Box
          sx={{

            position: "absolute",

            inset: 0,

            background:
              mode === "dark"
                ? `
                  radial-gradient(
                    circle at top left,
                    rgba(255,255,255,0.25),
                    transparent 55%
                  )
                `
                : `
                  radial-gradient(
                    circle at top left,
                    rgba(255,255,255,0.35),
                    transparent 55%
                  )
                `,

            zIndex: 0,
          }}
        />

        {/* CONTENT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
          }}
        >
          {children}
        </Box>

      </Button>

    </motion.div>
  );
}