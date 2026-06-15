"use client";

import {
  Card,
  Box,
  useTheme,
} from "@mui/material";

import {
  motion,
} from "framer-motion";

export default function GlassCard({
  children,
  sx,
}) {

  const theme =
    useTheme();

  const isDark =
    theme.palette.mode ===
    "dark";

  return (

    <motion.div

      whileHover={{
        y: -6,
        scale: 1.01,
      }}

      transition={{
        duration: 0.3,
      }}
    >

      <Card
        sx={{

          position: "relative",

          overflow: "hidden",

          background:
            isDark
              ? `
                linear-gradient(
                  135deg,
                  rgba(15,23,42,0.82),
                  rgba(30,41,59,0.72)
                )
              `
              : `
                linear-gradient(
                  135deg,
                  rgba(255,255,255,0.72),
                  rgba(248,250,252,0.65)
                )
              `,

          backdropFilter:
            "blur(24px)",

          border:
            `1px solid ${theme.palette.custom.border}`,

          borderRadius: "28px",

          boxShadow:
            isDark
              ? `
                0 8px 32px rgba(0,0,0,0.45),
                0 0 30px rgba(124,77,255,0.08)
              `
              : `
                0 8px 30px rgba(15,23,42,0.08),
                0 0 20px rgba(59,130,246,0.06)
              `,

          transition:
            "all 0.35s ease",

          "&:hover": {

            border:
              `1px solid ${theme.palette.custom.glow}`,

            boxShadow:
              isDark
                ? `
                  0 10px 40px rgba(0,0,0,0.55),
                  0 0 50px rgba(0,229,255,0.12)
                `
                : `
                  0 10px 40px rgba(15,23,42,0.12),
                  0 0 35px rgba(59,130,246,0.10)
                `,
          },

          ...sx,
        }}
      >

        {/* TOP GLOW */}
        <Box
          sx={{

            position: "absolute",

            top: -80,
            right: -80,

            width: 180,
            height: 180,

            borderRadius: "50%",

            background:
              isDark
                ? "rgba(0,229,255,0.10)"
                : "rgba(59,130,246,0.08)",

            filter: "blur(70px)",

            zIndex: 0,
          }}
        />

        {/* BOTTOM GLOW */}
        <Box
          sx={{

            position: "absolute",

            bottom: -80,
            left: -80,

            width: 180,
            height: 180,

            borderRadius: "50%",

            background:
              isDark
                ? "rgba(124,77,255,0.10)"
                : "rgba(99,102,241,0.08)",

            filter: "blur(70px)",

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

      </Card>

    </motion.div>
  );
}