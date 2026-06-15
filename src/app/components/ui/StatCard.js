"use client";

import {
  Typography,
  Box,
  useTheme,
} from "@mui/material";

import {
  motion,
} from "framer-motion";

import GlassCard from "./GlassCard";

export default function StatCard({
  title,
  value,
}) {

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  return (

    <motion.div
      whileHover={{
        y: -4,
      }}

      transition={{
        duration: 0.25,
      }}

      style={{
        height: "100%",
      }}
    >

      <GlassCard
        sx={{

          padding: {
            xs: 3,
            md: 4,
          },

          textAlign: "center",

          height: "100%",

          minHeight: "190px",

          display: "flex",

          flexDirection: "column",

          justifyContent: "center",

          alignItems: "center",

          position: "relative",

          overflow: "hidden",

          transition:
            "all 0.35s ease",

          border:
            isDark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid rgba(15,23,42,0.06)",

          backdropFilter:
            "blur(18px)",

          "&:hover": {

            boxShadow: isDark
              ? `
                0 20px 50px rgba(0,0,0,0.45),
                0 0 40px rgba(0,229,255,0.10)
              `
              : `
                0 16px 40px rgba(15,23,42,0.10),
                0 0 30px rgba(124,77,255,0.08)
              `,
          },
        }}
      >

        {/* TOP RIGHT GLOW */}
        <Box
          sx={{
            position: "absolute",

            top: -50,
            right: -50,

            width: 140,
            height: 140,

            borderRadius: "50%",

            background: isDark
              ? "rgba(0,229,255,0.10)"
              : "rgba(99,102,241,0.10)",

            filter: "blur(55px)",

            zIndex: 0,
          }}
        />

        {/* BOTTOM LEFT GLOW */}
        <Box
          sx={{
            position: "absolute",

            bottom: -60,
            left: -60,

            width: 140,
            height: 140,

            borderRadius: "50%",

            background: isDark
              ? "rgba(124,77,255,0.10)"
              : "rgba(6,182,212,0.08)",

            filter: "blur(55px)",

            zIndex: 0,
          }}
        />

        {/* TITLE */}
        <Typography
          sx={{

            color:
              theme.palette.text.secondary,

            fontSize: {
              xs: "0.95rem",
              md: "1rem",
            },

            marginBottom: 2,

            fontWeight: 600,

            letterSpacing: "0.4px",

            position: "relative",

            zIndex: 2,

            opacity: 0.95,
          }}
        >
          {title}
        </Typography>

        {/* VALUE */}
        <Typography
          sx={{

            fontWeight: 900,

            lineHeight: 1,

            letterSpacing: "-1px",

            fontSize: {
              xs: "2.3rem",
              md: "3rem",
            },

            background:
              isDark
                ? `
                  linear-gradient(
                    135deg,
                    #8b5cf6 0%,
                    #3b82f6 50%,
                    #00e5ff 100%
                  )
                `
                : `
                  linear-gradient(
                    135deg,
                    #6d28d9 0%,
                    #2563eb 55%,
                    #0891b2 100%
                  )
                `,

            WebkitBackgroundClip:
              "text",

            WebkitTextFillColor:
              "transparent",

            position: "relative",

            zIndex: 2,

            textShadow:
              isDark
                ? "0 0 30px rgba(124,77,255,0.10)"
                : "0 0 20px rgba(99,102,241,0.08)",
          }}
        >
          {value}
        </Typography>

      </GlassCard>

    </motion.div>
  );
}