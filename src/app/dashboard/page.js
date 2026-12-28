"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  Typography,
  Grid,
  Box,
  MenuItem,
  Autocomplete,
  Stack,
  useTheme,
} from "@mui/material";

import { motion } from "framer-motion";

import Navbar from "../components/Navbar";

import roles from "../../data/roles";

import {
  startInterview,
  getInterviewHistory,
} from "../services/api";

import PageContainer from
"../components/layout/PageContainer";

import SectionTitle from
"../components/common/SectionTitle";

import GlowButton from
"../components/ui/GlowButton";

import GlassCard from
"../components/ui/GlassCard";

import GlowInput from
"../components/ui/GlowInput";

import AnimatedBackground from
"../components/ui/AnimatedBackground";

import AnalyticsCard from
"../components/ui/AnalyticsCard";

import AIInsightsCard from
"../components/ui/AIInsightsCard";

import RoleAnalyticsCard from
"../components/ui/RoleAnalyticsCard";

export default function Dashboard() {

  const router = useRouter();

  const [role, setRole] =
    useState("");

  const [history, setHistory] =
    useState([]);

  const [difficulty, setDifficulty] =
    useState("easy");

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  useEffect(() => {

    const token =
      localStorage.getItem("token");

    if (!token) {

      router.push("/login");

      return;
    }

    fetchHistory(token);

  }, []);

  const fetchHistory = async (
    token
  ) => {

    const data =
      await getInterviewHistory(
        token
      );

    setHistory(data);
  };

  const handleStart = async () => {

    const token =
      localStorage.getItem("token");

  // ===============================
  // CHANGED
  // Sending interviewType = written
  // ===============================

  const data =
    await startInterview(
      role,
      difficulty,
      "written",
      token
    );

    if (data._id) {

      router.push(
        `/interview/${data._id}`
      );
    }
  };

  // ANALYTICS

  const totalInterviews =
    history.length;

  const averageScore =
    history.length > 0
      ? (
          history.reduce(
            (acc, interview) => {

              const scores =
                interview.feedback?.reduce(
                  (sum, item) =>
                    sum + item.score,
                  0
                ) || 0;

              const avg =
                interview.feedback
                  ?.length > 0
                  ? scores /
                    interview
                      .feedback.length
                  : 0;

              return acc + avg;

            },
            0
          ) / history.length
        ).toFixed(1)
      : 0;

    const handleVoiceInterview = async () => {

  const token = localStorage.getItem("token");

  const data = await startInterview(
    role,
    difficulty,
    "voice",
    token
  );

  if (data._id) {

    router.push(
      `/voice-interview/${data._id}`
    );

  }

};

  return (
    <>
      <Navbar />

      <AnimatedBackground />

      <PageContainer>

        {/* HEADER */}
        <Box
          sx={{
            marginBottom: 5,
          }}
        >
          <Typography
            sx={{
              color:
                isDark
                  ? "#00e5ff"
                  : "#2563eb",

              fontWeight: 700,

              letterSpacing: 1.5,

              textTransform:
                "uppercase",

              fontSize: "0.9rem",
            }}
          >
            AI Interview Platform
          </Typography>

          <SectionTitle>
            Dashboard
          </SectionTitle>

          <Typography
            sx={{
              color:
                theme.palette.text.secondary,

              marginTop: -1,
            }}
          >
            Practice interviews,
            improve answers, and
            track your progress.
          </Typography>
        </Box>


        {/* START INTERVIEW */}

<motion.div
  initial={{
    opacity: 0,
    y: 30,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: 0.5,
  }}
>

  <GlassCard
    sx={{
      padding: 4,
      marginBottom: 5,
    }}
  >

    <Typography
      variant="h6"
      sx={{
        color:
          theme.palette.text.primary,
        marginBottom: 3,
        fontWeight: 700,
      }}
    >
      Start New Interview
    </Typography>

    {/* ROLE */}

    <Autocomplete
      options={roles}
      value={role}
      onChange={(
        event,
        newValue
      ) =>
        setRole(
          newValue || ""
        )
      }
      slotProps={{
        paper: {
          sx: {
            background:
              isDark
                ? "#0f172a"
                : "#ffffff",

            color:
              theme.palette.text.primary,

            border:
              isDark
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid rgba(15,23,42,0.08)",

            mt: 1,
            borderRadius: 3,
          },
        },
      }}
      renderInput={(params) => (
        <GlowInput
          {...params}
          label="Select Role"
        />
      )}
    />

    {/* DIFFICULTY */}

    <GlowInput
      select
      fullWidth
      label="Select Difficulty"
      value={difficulty}
      onChange={(e) =>
        setDifficulty(
          e.target.value
        )
      }
      sx={{
        marginTop: 3,
      }}
    >
      <MenuItem value="easy">
        Easy
      </MenuItem>

      <MenuItem value="medium">
        Medium
      </MenuItem>

      <MenuItem value="hard">
        Hard
      </MenuItem>

    </GlowInput>

    {/* INTERVIEW MODES */}

    <Grid
      container
      spacing={3}
      sx={{
        marginTop: 2,
      }}
    >

      {/* WRITTEN */}

      <Grid
        size={{
          xs: 12,
          md: 6,
        }}
      >

        <GlassCard
          sx={{
            padding: 3,
            height: "100%",
          }}
        >

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              marginBottom: 1,
            }}
          >
            Written Interview
          </Typography>

          <Typography
            sx={{
              color:
                theme.palette.text.secondary,
              marginBottom: 3,
            }}
          >
            Answer AI generated interview
            questions using text and receive
            detailed AI evaluation,
            scores and improvements.
          </Typography>

          <GlowButton
            fullWidth
            onClick={handleStart}
          >
            Start Written Interview
          </GlowButton>

        </GlassCard>

      </Grid>

      {/* VOICE */}

      <Grid
        size={{
          xs: 12,
          md: 6,
        }}
      >

        <GlassCard
          sx={{
            padding: 3,
            height: "100%",
          }}
        >

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              marginBottom: 1,
            }}
          >
            Voice Interview 🎤
          </Typography>

          <Typography
            sx={{
              color:
                theme.palette.text.secondary,
              marginBottom: 3,
            }}
          >
            Experience a real AI interview
            with spoken questions,
            voice answers,
            live transcription,
            and detailed AI feedback.
          </Typography>

          <GlowButton
            fullWidth
            onClick={handleVoiceInterview}
          >
            Start Voice Interview
          </GlowButton>

        </GlassCard>

      </Grid>

    </Grid>

  </GlassCard>

</motion.div>


        {/* PREMIUM ANALYTICS */}

        <Grid
          container
          spacing={3}
          sx={{
            marginBottom: 6,
          }}
        >
          <Grid
            xs={12}
            md={4}
          >
            <AnalyticsCard
              title="Total Interviews"
              value={totalInterviews}
              subtitle="AI interviews completed"
              history={history}
            />
          </Grid>

          <Grid
            xs={12}
            md={4}
          >
            <AnalyticsCard
              title="Average Score"
              value={`${averageScore}/10`}
              subtitle="Overall performance"
              history={history}
            />
          </Grid>

          <Grid
            xs={12}
            md={4}
          >
            <AnalyticsCard
              title="Difficulty"
              value={difficulty}
              subtitle="Current selected level"
              history={history}
            />
          </Grid>
        </Grid>

        {/* AI INSIGHTS */}

        <Box
          sx={{
            marginBottom: 6,
          }}
        >
          <Stack spacing={4}>
            <AIInsightsCard history={history} />

            <RoleAnalyticsCard history={history} />
          </Stack>
        </Box>

        {/* HISTORY */}

        <Box>

          <Typography
            variant="h5"
            sx={{
              color:
                theme.palette.text.primary,

              fontWeight: 700,

              marginBottom: 3,
            }}
          >
            Interview History
          </Typography>

          {history.length === 0 && (

            <GlassCard
              sx={{
                padding: 4,

                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  color:
                    theme.palette.text.secondary,
                }}
              >
                No interviews yet.
                Start your first AI interview.
              </Typography>
            </GlassCard>
          )}

          <Grid container spacing={3}>

            {history.map((item) => (

              <Grid
                key={item._id}
                size={{
                  xs: 12,
                  md: 6,
                  lg: 4,
                }}
              >
                <motion.div
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                  }}

                  transition={{
                    duration: 0.25,
                  }}

            // ===============================
            // CHANGED
            // Open correct interview type
            // ===============================

            onClick={() => {

              if (item.status === "completed") {

                router.push(`/results/${item._id}`);

                return;

              }

              if (item.interviewType === "voice") {

                router.push(
                  `/voice-interview/${item._id}`
                );

              } else {

                router.push(
                  `/interview/${item._id}`
                );

              }

            }}

                  style={{
                    height: "100%",

                    cursor: "pointer",
                  }}
                >
                  <GlassCard
                    sx={{
                      height: "220px",

                      padding: 3,

                      display: "flex",

                      flexDirection: "column",

                      justifyContent:
                        "space-between",
                    }}
                  >

                    {/* TOP */}
                    <Box>

                      <Typography
                        variant="h6"
                        sx={{
                          color:
                            theme.palette.text.primary,

                          fontWeight: 700,

                          marginBottom: 2,
                        }}
                      >
                        {item.role}
                      </Typography>

                      <Box
                        sx={{
                          display:
                            "inline-flex",

                          padding:
                            "6px 14px",

                          borderRadius:
                            "999px",

                          background:
                            item.status ===
                            "completed"
                              ? "rgba(34,197,94,0.15)"
                              : "rgba(250,204,21,0.15)",

                          color:
                            item.status ===
                            "completed"
                              ? "#22c55e"
                              : "#facc15",

                          fontWeight: 700,

                          fontSize:
                            "0.85rem",
                        }}
                      >
                        {item.status}
                      </Box>
                    </Box>

                    {/* MIDDLE */}
                    <Box>

                      <Typography
                        sx={{
                          color:
                            theme.palette.text.secondary,

                          marginBottom: 1,
                        }}
                      >
                        Difficulty:{" "}
                        {item.difficulty}
                      </Typography>

                      <Typography
                        sx={{
                          color:
                            theme.palette.text.secondary,
                        }}
                      >
                        {new Date(
                          item.createdAt
                        ).toLocaleDateString()}
                      </Typography>

                    </Box>

                    {/* BOTTOM */}
                    <Typography
                      sx={{
                        color:
                          isDark
                            ? "#00e5ff"
                            : "#2563eb",

                        fontWeight: 700,
                      }}
                    >
                      Click to View →
                    </Typography>

                  </GlassCard>

                </motion.div>

              </Grid>

            ))}
          </Grid>

        </Box>

      </PageContainer>
    </>
  );
}