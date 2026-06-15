"use client";

import {
  Box,
  Typography,
  Grid,
  useTheme,
} from "@mui/material";

import AutoAwesomeIcon from
"@mui/icons-material/AutoAwesome";

import PsychologyIcon from
"@mui/icons-material/Psychology";

import EmojiEventsIcon from
"@mui/icons-material/EmojiEvents";

import { motion } from "framer-motion";

export default function AIInsightsCard(props) {

  const history = Array.isArray(props?.history)
    ? props.history
    : [];

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  // ROLE COUNT
  const roleCount = {};

  for (const item of history) {

    if (item?.role) {

      roleCount[item.role] =
        (roleCount[item.role] || 0) + 1;
    }
  }

  let bestRole = "No data";

  const roles =
    Object.keys(roleCount);

  if (roles.length > 0) {

    bestRole = roles.reduce(
      (a, b) =>
        roleCount[a] > roleCount[b]
          ? a
          : b
    );
  }

  // SCORES
  const scores = [];

  for (const item of history) {

    if (Array.isArray(item?.feedback)) {

      for (const feedback of item.feedback) {

        if (
          typeof feedback?.score === "number"
        ) {

          scores.push(
            feedback.score
          );
        }
      }
    }
  }

  let avgScore = "0";

  if (scores.length > 0) {

    avgScore = (
      scores.reduce(
        (a, b) => a + b,
        0
      ) / scores.length
    ).toFixed(1);
  }

  return (

    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}
    >

      <Box
        sx={{

          padding: 4,

          borderRadius: "30px",

          position: "relative",

          overflow: "hidden",

          backdropFilter:
            "blur(18px)",

          background:
            isDark
              ? `
                linear-gradient(
                  145deg,
                  rgba(124,77,255,0.18),
                  rgba(0,229,255,0.10)
                )
              `
              : `
                linear-gradient(
                  145deg,
                  rgba(255,255,255,0.88),
                  rgba(241,245,249,0.82)
                )
              `,

          border:
            isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(15,23,42,0.08)",

          boxShadow:
            isDark
              ? `
                0 0 40px rgba(124,77,255,0.18)
              `
              : `
                0 15px 40px rgba(15,23,42,0.08)
              `,
        }}
      >

        {/* GLOW */}
        <Box
          sx={{

            position: "absolute",

            width: "220px",
            height: "220px",

            borderRadius: "50%",

            background:
              isDark
                ? "rgba(124,77,255,0.16)"
                : "rgba(124,77,255,0.10)",

            filter: "blur(100px)",

            top: -80,
            right: -80,
          }}
        />

        {/* HEADER */}
        <Box
          sx={{

            display: "flex",

            alignItems: "center",

            gap: 1.5,

            marginBottom: 4,

            position: "relative",

            zIndex: 2,
          }}
        >

          <AutoAwesomeIcon
            sx={{
              color:
                isDark
                  ? "#00e5ff"
                  : "#2563eb",

              fontSize: 30,
            }}
          />

          <Typography
            variant="h4"
            sx={{

              color:
                theme.palette.text.primary,

              fontWeight: 800,
            }}
          >
            AI Insights
          </Typography>

        </Box>

        {/* INSIGHT CARDS */}
        <Grid container spacing={3}>

          {/* STRONGEST ROLE */}
          <Grid xs={12} md={4}>

            <Box
              sx={{

                padding: 3,

                borderRadius: "22px",

                background:
                  isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(255,255,255,0.72)",

                border:
                  isDark
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "1px solid rgba(15,23,42,0.06)",

                backdropFilter:
                  "blur(12px)",

                transition:
                  "all 0.3s ease",

                "&:hover": {

                  transform:
                    "translateY(-4px)",

                  boxShadow:
                    isDark
                      ? `
                        0 10px 25px rgba(0,0,0,0.30)
                      `
                      : `
                        0 10px 24px rgba(15,23,42,0.08)
                      `,
                },
              }}
            >

              <EmojiEventsIcon
                sx={{
                  color: "#facc15",

                  fontSize: 34,

                  marginBottom: 1,
                }}
              />

              <Typography
                sx={{

                  color:
                    theme.palette.text.secondary,

                  marginBottom: 1,

                  fontWeight: 500,
                }}
              >
                Strongest Role
              </Typography>

              <Typography
                variant="h6"
                sx={{

                  color:
                    theme.palette.text.primary,

                  fontWeight: 700,
                }}
              >
                {bestRole}
              </Typography>

            </Box>

          </Grid>

          {/* PERFORMANCE */}
          <Grid xs={12} md={4}>

            <Box
              sx={{

                padding: 3,

                borderRadius: "22px",

                background:
                  isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(255,255,255,0.72)",

                border:
                  isDark
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "1px solid rgba(15,23,42,0.06)",

                backdropFilter:
                  "blur(12px)",

                transition:
                  "all 0.3s ease",

                "&:hover": {

                  transform:
                    "translateY(-4px)",

                  boxShadow:
                    isDark
                      ? `
                        0 10px 25px rgba(0,0,0,0.30)
                      `
                      : `
                        0 10px 24px rgba(15,23,42,0.08)
                      `,
                },
              }}
            >

              <PsychologyIcon
                sx={{
                  color:
                    isDark
                      ? "#00e5ff"
                      : "#2563eb",

                  fontSize: 34,

                  marginBottom: 1,
                }}
              />

              <Typography
                sx={{

                  color:
                    theme.palette.text.secondary,

                  marginBottom: 1,

                  fontWeight: 500,
                }}
              >
                Average Performance
              </Typography>

              <Typography
                variant="h6"
                sx={{

                  color:
                    theme.palette.text.primary,

                  fontWeight: 700,
                }}
              >
                {avgScore}/10
              </Typography>

            </Box>

          </Grid>

          {/* AI RECOMMENDATION */}
          <Grid xs={12} md={4}>

            <Box
              sx={{

                padding: 3,

                borderRadius: "22px",

                background:
                  isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(255,255,255,0.72)",

                border:
                  isDark
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "1px solid rgba(15,23,42,0.06)",

                backdropFilter:
                  "blur(12px)",

                transition:
                  "all 0.3s ease",

                "&:hover": {

                  transform:
                    "translateY(-4px)",

                  boxShadow:
                    isDark
                      ? `
                        0 10px 25px rgba(0,0,0,0.30)
                      `
                      : `
                        0 10px 24px rgba(15,23,42,0.08)
                      `,
                },
              }}
            >

              <AutoAwesomeIcon
                sx={{
                  color:
                    isDark
                      ? "#7c4dff"
                      : "#6366f1",

                  fontSize: 34,

                  marginBottom: 1,
                }}
              />

              <Typography
                sx={{

                  color:
                    theme.palette.text.secondary,

                  marginBottom: 1,

                  fontWeight: 500,
                }}
              >
                AI Recommendation
              </Typography>

              <Typography
                sx={{

                  color:
                    theme.palette.text.primary,

                  fontWeight: 600,

                  lineHeight: 1.6,
                }}
              >
                Practice more hard-level
                interviews to improve
                confidence.
              </Typography>

            </Box>

          </Grid>

        </Grid>

      </Box>

    </motion.div>
  );
}