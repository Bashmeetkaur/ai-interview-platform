"use client";

import {
  Typography,
  Box,
  useTheme,
} from "@mui/material";

import TrendingUpIcon from
"@mui/icons-material/TrendingUp";

import { motion } from "framer-motion";

import GlassCard from "./GlassCard";

export default function AnalyticsCard({
  title,
  value,
  subtitle,
}) {

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  return (

    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}

      transition={{
        duration: 0.3,
      }}

      style={{
        height: "100%",
      }}
    >

      <GlassCard
        sx={{

          padding: 3,

          height: "100%",

          position: "relative",

          overflow: "hidden",

          background:
            isDark
              ? `
                linear-gradient(
                  145deg,
                  rgba(255,255,255,0.08),
                  rgba(255,255,255,0.03)
                )
              `
              : `
                linear-gradient(
                  145deg,
                  rgba(255,255,255,0.92),
                  rgba(241,245,249,0.82)
                )
              `,

          border:
            isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(15,23,42,0.08)",

          transition:
            "all 0.35s ease",

          "&:hover": {

            boxShadow:
              isDark
                ? `
                  0 20px 45px rgba(0,0,0,0.45),
                  0 0 40px rgba(0,229,255,0.12)
                `
                : `
                  0 18px 35px rgba(15,23,42,0.10),
                  0 0 30px rgba(124,77,255,0.08)
                `,
          },
        }}
      >

        {/* TOP GLOW */}
        <Box
          sx={{

            position: "absolute",

            top: -40,
            right: -40,

            width: 160,
            height: 160,

            borderRadius: "50%",

            background:
              isDark
                ? "rgba(0,229,255,0.15)"
                : "rgba(124,77,255,0.10)",

            filter: "blur(60px)",
          }}
        />

        {/* ICON */}
        <Box
          sx={{

            width: 54,
            height: 54,

            borderRadius: "16px",

            background:
              isDark
                ? `
                  linear-gradient(
                    135deg,
                    #7c4dff,
                    #00e5ff
                  )
                `
                : `
                  linear-gradient(
                    135deg,
                    #8b5cf6,
                    #2563eb
                  )
                `,

            display: "flex",

            alignItems: "center",

            justifyContent: "center",

            marginBottom: 2,

            boxShadow:
              isDark
                ? "0 0 20px rgba(124,77,255,0.4)"
                : "0 10px 24px rgba(99,102,241,0.18)",
          }}
        >
          <TrendingUpIcon
            sx={{
              color: "#ffffff",
            }}
          />
        </Box>

        {/* TITLE */}
        <Typography
          sx={{

            color:
              theme.palette.text.secondary,

            fontSize: "0.95rem",

            marginBottom: 1,

            fontWeight: 600,

            letterSpacing: "0.2px",
          }}
        >
          {title}
        </Typography>

        {/* VALUE */}
        <Typography
          variant="h3"
          sx={{

            fontWeight: 800,

            marginBottom: 1,

            fontSize: {
              xs: "2rem",
              md: "2.5rem",
            },

            background:
              isDark
                ? `
                  linear-gradient(
                    135deg,
                    #ffffff,
                    #cbd5e1
                  )
                `
                : `
                  linear-gradient(
                    135deg,
                    #0f172a,
                    #334155
                  )
                `,

            WebkitBackgroundClip:
              "text",

            WebkitTextFillColor:
              "transparent",
          }}
        >
          {value}
        </Typography>

        {/* SUBTITLE */}
        <Typography
          sx={{

            color:
              isDark
                ? "#64748b"
                : "#475569",

            fontSize: "0.9rem",

            lineHeight: 1.5,

            fontWeight: 500,
          }}
        >
          {subtitle}
        </Typography>

      </GlassCard>

    </motion.div>
  );
}