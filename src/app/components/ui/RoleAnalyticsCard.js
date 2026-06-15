"use client";

import {
  Box,
  Typography,
  useTheme,
} from "@mui/material";

import { motion } from "framer-motion";

import GlassCard from "./GlassCard";

export default function RoleAnalyticsCard({
  history = [],
}) {

  // SAFETY
  if (!Array.isArray(history)) {
    history = [];
  }

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  // COUNT ROLES
  const roleCount = {};

  history.forEach((item) => {

    if (!item?.role) return;

    roleCount[item.role] =
      (roleCount[item.role] || 0) + 1;
  });

  // SORT ROLES
  const topRoles =
    Object.entries(roleCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

  // MAX VALUE
  const maxCount =
    topRoles.length > 0
      ? topRoles[0][1]
      : 1;

  return (

    <GlassCard
      sx={{

        padding: 4,

        marginBottom: 5,

        position: "relative",

        overflow: "hidden",

        background:
          isDark
            ? `
              linear-gradient(
                145deg,
                rgba(15,23,42,0.88),
                rgba(30,41,59,0.82)
              )
            `
            : `
              linear-gradient(
                145deg,
                rgba(255,255,255,0.88),
                rgba(241,245,249,0.82)
              )
            `,
      }}
    >

      {/* BACKGROUND GLOW */}
      <Box
        sx={{

          position: "absolute",

          top: -50,
          right: -50,

          width: 180,
          height: 180,

          borderRadius: "50%",

          background:
            isDark
              ? "rgba(124,77,255,0.15)"
              : "rgba(124,77,255,0.10)",

          filter: "blur(80px)",
        }}
      />

      {/* TITLE */}
      <Typography
        variant="h5"
        sx={{

          color:
            theme.palette.text.primary,

          fontWeight: 700,

          marginBottom: 3,

          position: "relative",

          zIndex: 2,
        }}
      >
        Most Practiced Roles
      </Typography>

      {/* EMPTY STATE */}
      {topRoles.length === 0 ? (

        <Typography
          sx={{
            color:
              theme.palette.text.secondary,
          }}
        >
          No interview analytics yet.
        </Typography>

      ) : (

        topRoles.map(
          ([role, count], index) => {

            const percentage =
              (count / maxCount) * 100;

            return (

              <motion.div
                key={role}

                initial={{
                  opacity: 0,
                  x: -20,
                }}

                animate={{
                  opacity: 1,
                  x: 0,
                }}

                transition={{
                  delay: index * 0.1,
                }}
              >

                <Box
                  sx={{
                    marginBottom: 3,
                  }}
                >

                  {/* ROLE + COUNT */}
                  <Box
                    sx={{

                      display: "flex",

                      justifyContent:
                        "space-between",

                      alignItems: "center",

                      marginBottom: 1,
                    }}
                  >

                    <Typography
                      sx={{

                        color:
                          theme.palette.text.primary,

                        fontWeight: 600,

                        fontSize: "0.98rem",
                      }}
                    >
                      {role}
                    </Typography>

                    <Typography
                      sx={{

                        color:
                          theme.palette.text.secondary,

                        fontWeight: 600,
                      }}
                    >
                      {count}
                    </Typography>

                  </Box>

                  {/* PROGRESS BAR CONTAINER */}
                  <Box
                    sx={{

                      width: "100%",

                      height: "12px",

                      borderRadius: "20px",

                      background:
                        isDark
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(15,23,42,0.08)",

                      overflow: "hidden",

                      position: "relative",
                    }}
                  >

                    {/* PROGRESS */}
                    <motion.div
                      initial={{
                        width: 0,
                      }}

                      animate={{
                        width: `${percentage}%`,
                      }}

                      transition={{
                        duration: 0.8,
                      }}

                      style={{

                        height: "100%",

                        borderRadius:
                          "20px",

                        background:
                          isDark
                            ? `
                              linear-gradient(
                                90deg,
                                #7c4dff,
                                #00e5ff
                              )
                            `
                            : `
                              linear-gradient(
                                90deg,
                                #8b5cf6,
                                #2563eb
                              )
                            `,

                        boxShadow:
                          isDark
                            ? `
                              0 0 18px rgba(124,77,255,0.35)
                            `
                            : `
                              0 0 14px rgba(99,102,241,0.18)
                            `,
                      }}
                    />

                  </Box>

                </Box>

              </motion.div>
            );
          }
        )
      )}

    </GlassCard>
  );
}