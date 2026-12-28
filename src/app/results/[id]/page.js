"use client";

import Navbar from
"../../components/Navbar";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "next/navigation";

import {
  Typography,
  Box,
  Grid,
  LinearProgress,
  useTheme,
} from "@mui/material";

import { motion } from
"framer-motion";

import PageContainer from
"../../components/layout/PageContainer";

import GlassCard from
"../../components/ui/GlassCard";

import AnimatedBackground from
"../../components/ui/AnimatedBackground";

import StatCard from
"../../components/ui/StatCard";

import GlowButton from
"../../components/ui/GlowButton";

import { generatePDF } from
"../../utils/generatePDF";

export default function ResultsPage() {

  const { id } =
    useParams();

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  const [interview,
    setInterview] =
      useState(null);

  const [userName,
    setUserName] =
      useState("");

  useEffect(() => {

    const fetchResults =
      async () => {

        const token =
          localStorage.getItem(
            "token"
          );

        const res =
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/interviews/${id}`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        const data =
          await res.json();

        setInterview(data);
      };

    fetchResults();

    const storedName =
      localStorage.getItem(
        "userName"
      );

    setUserName(
      storedName || "User"
    );

  }, [id]);

  if (!interview) {

    return (
      <>
        <Navbar />

        <AnimatedBackground />

        <PageContainer>

          <Typography
            sx={{
              color:
                theme.palette.text.primary,

              fontSize: "1.2rem",

              fontWeight: 600,
            }}
          >
            Loading Results...
          </Typography>

        </PageContainer>
      </>
    );
  }

  const feedback = Array.isArray(interview.feedback)
  ? interview.feedback
  : [];

  const questions = Array.isArray(interview.questions)
  ? interview.questions
  : [];
  
  const answers = Array.isArray(interview.answers)
  ? interview.answers
  : [];
  
  const voiceAnswers = Array.isArray(interview.voiceAnswers)
  ? interview.voiceAnswers
  : [];

  // const totalScore =
  //   interview.feedback.reduce(
  //     (acc, item) =>
  //       acc + item.score,
  //     0
  //   );

  // const averageScore =
  //   (
  //     totalScore /
  //     interview.feedback.length
  //   ).toFixed(1);

  // const highestScore =
  //   Math.max(
  //     ...interview.feedback.map(
  //       (item) => item.score
  //     )
  //   );

  const totalScore =
  feedback.reduce(
    (acc, item) =>
      acc + item.score,
    0
  );

const averageScore =
  feedback.length > 0
    ? (totalScore / feedback.length).toFixed(1)
    : "0.0";

const highestScore =
  feedback.length > 0
    ? Math.max(
        ...feedback.map(
          (item) => item.score
        )
      )
    : 0;

  const performanceLabel =
    averageScore >= 8
      ? "Excellent"
      : averageScore >= 6
      ? "Good"
      : averageScore >= 4
      ? "Average"
      : "Needs Improvement";

  const handleDownloadPDF =
    () => {

      generatePDF(
        interview,
        averageScore,
        userName
      );
    };

  const sectionCardStyle = {

    padding: 2.5,

    borderRadius: "18px",

    background: isDark
      ? "rgba(255,255,255,0.03)"
      : "rgba(15,23,42,0.03)",

    border: isDark
      ? "1px solid rgba(255,255,255,0.06)"
      : "1px solid rgba(15,23,42,0.06)",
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
              color: "#00e5ff",

              textTransform:
                "uppercase",

              letterSpacing: 2,

              fontWeight: 700,

              marginBottom: 1,
            }}
          >
            AI Evaluation Report
          </Typography>

          <Typography
            sx={{
              fontSize: {
                xs: "2rem",
                md: "3rem",
              },

              fontWeight: 800,

              color:
                theme.palette.text.primary,
            }}
          >
            Interview Results
          </Typography>

          <Typography
            sx={{
              color:
                theme.palette.text.secondary,

              marginTop: 1,
            }}
          >
            Role:
            {" "}
            {interview.role}
          </Typography>

        </Box>

        {/* STATS */}
        <Grid
          container
          spacing={3}
          sx={{
            marginBottom: 5,
          }}
        >

          <Grid xs={12} md={3}>
            <StatCard
              title="Average Score"
              value={`${averageScore}/10`}
            />
          </Grid>

          <Grid xs={12} md={3}>
            <StatCard
              title="Highest Score"
              value={`${highestScore}/10`}
            />
          </Grid>

          <Grid xs={12} md={3}>
            <StatCard
              title="Questions"
              value={
                questions.length
              }
            />
          </Grid>

          <Grid xs={12} md={3}>
            <StatCard
              title="Performance"
              value={performanceLabel}
            />
          </Grid>

        </Grid>

        {/* AI SUMMARY */}
        <GlassCard
          sx={{
            padding: 4,
            marginBottom: 5,
          }}
        >

          <Typography
            variant="h5"
            sx={{
              color:
                theme.palette.text.primary,

              fontWeight: 700,

              marginBottom: 3,
            }}
          >
            AI Summary
          </Typography>

          <Box
            sx={{
              ...sectionCardStyle,
            }}
          >

            <Typography
              sx={{
                color:
                  theme.palette.text.secondary,

                lineHeight: 1.9,

                fontSize: "1rem",
              }}
            >
              You completed a{" "}
              <b>{interview.role}</b> interview
              with an average score of{" "}
              <b>{averageScore}/10</b>.

              Your strongest answer scored{" "}
              <b>{highestScore}/10</b>.

              Overall performance is classified
              as{" "}

              <Box
                component="span"
                sx={{
                  color:
                    performanceLabel ===
                    "Excellent"
                      ? "#22c55e"
                      : performanceLabel ===
                        "Good"
                      ? "#00e5ff"
                      : performanceLabel ===
                        "Average"
                      ? "#facc15"
                      : "#ef4444",

                  fontWeight: 700,
                }}
              >
                {performanceLabel}
              </Box>
            </Typography>

          </Box>

        </GlassCard>

        {/* FEEDBACK */}
        {feedback.map(
          (item, index) => {

            const scoreColor =
              item.score >= 8
                ? "#22c55e"
                : item.score >= 5
                ? "#facc15"
                : "#ef4444";

            return (

              <motion.div
                key={index}

                initial={{
                  opacity: 0,
                  y: 20,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: index * 0.1,
                }}

                whileHover={{
                  y: -4,
                }}
              >

                <GlassCard
                  sx={{

                    padding: 4,

                    marginBottom: 4,

                    position: "relative",

                    overflow: "hidden",

                    background: isDark
                      ? `
                        linear-gradient(
                          145deg,
                          rgba(15,23,42,0.82),
                          rgba(30,41,59,0.72)
                        )
                      `
                      : `
                        linear-gradient(
                          145deg,
                          rgba(255,255,255,0.92),
                          rgba(241,245,249,0.82)
                        )
                      `,
                  }}
                >

                  {/* GLOW */}
                  <Box
                    sx={{
                      position: "absolute",

                      top: -40,
                      right: -40,

                      width: 140,
                      height: 140,

                      borderRadius: "50%",

                      background:
                        "rgba(0,229,255,0.10)",

                      filter: "blur(50px)",
                    }}
                  />

                  {/* HEADER */}
                  <Box
                    sx={{
                      display: "flex",

                      justifyContent:
                        "space-between",

                      alignItems: "center",

                      marginBottom: 3,

                      flexWrap: "wrap",

                      gap: 2,
                    }}
                  >

                    <Typography
                      sx={{
                        color: "#00e5ff",

                        fontWeight: 700,

                        fontSize: "1rem",
                      }}
                    >
                      Question {index + 1}
                    </Typography>

                    {/* SCORE */}
                    <Box
                      sx={{
                        padding:
                          "10px 18px",

                        borderRadius:
                          "14px",

                        background: isDark
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(15,23,42,0.04)",

                        border:
                          `1px solid ${scoreColor}`,
                      }}
                    >

                      <Typography
                        sx={{
                          color: scoreColor,

                          fontWeight: 800,

                          fontSize: "1rem",
                        }}
                      >
                        {item.score}/10
                      </Typography>

                    </Box>

                  </Box>

                  {/* QUESTION */}
                  <Typography
                    sx={{
                      color:
                        theme.palette.text.primary,

                      fontWeight: 700,

                      marginBottom: 3,

                      lineHeight: 1.6,

                      fontSize: {
                        xs: "1.1rem",
                        md: "1.35rem",
                      },
                    }}
                  >
                    {item.question}
                  </Typography>

                  {/* PROGRESS */}
                  <LinearProgress
                    variant="determinate"

                    value={item.score * 10}

                    sx={{

                      height: 12,

                      borderRadius: 20,

                      marginBottom: 4,

                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(15,23,42,0.08)",

                      "& .MuiLinearProgress-bar": {

                        borderRadius: 20,

                        background:
                          item.score >= 8
                            ? "linear-gradient(90deg,#22c55e,#4ade80)"
                            : item.score >= 5
                            ? "linear-gradient(90deg,#facc15,#fde047)"
                            : "linear-gradient(90deg,#ef4444,#f87171)",
                      },
                    }}
                  />

                  {/* ANSWER */}
                  <Box
                    sx={{
                      marginBottom: 4,
                    }}
                  >

                    <Typography
                      sx={{
                        color: "#00e5ff",

                        fontWeight: 700,

                        marginBottom: 1.5,
                      }}
                    >
                      Your Answer
                    </Typography>

                    <Box
                      sx={{
                        ...sectionCardStyle,
                      }}
                    >

                    <Typography
                      sx={{
                        color:
                          theme.palette.text.secondary,

                        lineHeight: 1.9,
                      }}
                    >
                    {interview.interviewType === "voice"
                      ? voiceAnswers[index]?.transcript ||
                        "No transcript available"
                      : answers[index]?.answer ||
                        "No answer available"}
                    </Typography>

                    {interview.interviewType === "voice" &&
                    voiceAnswers[index]?.audioUrl && (

                      <Box
                        sx={{
                          marginTop: 3,
                          padding: 2.5,
                          borderRadius: "16px",
                          background: isDark
                            ? "rgba(0,229,255,0.05)"
                            : "rgba(0,229,255,0.04)",
                          border: isDark
                            ? "1px solid rgba(0,229,255,0.15)"
                            : "1px solid rgba(0,229,255,0.18)",
                        }}
                      >

                        <Typography
                          sx={{
                            color: "#00e5ff",
                            fontWeight: 700,
                            marginBottom: 1.5,
                          }}
                        >
                          🎧 Voice Recording
                        </Typography>

                        <audio
                          controls
                          preload="metadata"
                          src={voiceAnswers[index].audioUrl}
                          style={{
                            width: "100%",
                            display: "block",
                          }}
                        >
                          Your browser does not support audio playback.
                        </audio>

                      </Box>
                  )}

                    </Box>

                  </Box>

                  {/* AI FEEDBACK */}
                  <Box
                    sx={{
                      marginBottom: 4,
                    }}
                  >

                    <Typography
                      sx={{
                        color: "#22c55e",

                        fontWeight: 700,

                        marginBottom: 1.5,
                      }}
                    >
                      AI Feedback
                    </Typography>

                    <Box
                      sx={{
                        padding: 2.5,

                        borderRadius: "18px",

                        background:
                          "rgba(34,197,94,0.08)",

                        border:
                          "1px solid rgba(34,197,94,0.12)",
                      }}
                    >

                      <Typography
                        sx={{
                          color:
                            theme.palette.text.secondary,

                          lineHeight: 1.9,
                        }}
                      >
                        {item.comment}
                      </Typography>

                    </Box>

                  </Box>

                  {/* IMPROVEMENT */}
                  <Box>

                    <Typography
                      sx={{
                        color: "#facc15",

                        fontWeight: 700,

                        marginBottom: 1.5,
                      }}
                    >
                      Improvement Suggestion
                    </Typography>

                    <Box
                      sx={{
                        padding: 2.5,

                        borderRadius: "18px",

                        background:
                          "rgba(250,204,21,0.08)",

                        border:
                          "1px solid rgba(250,204,21,0.12)",
                      }}
                    >

                      <Typography
                        sx={{
                          color:
                            theme.palette.text.secondary,

                          lineHeight: 1.9,
                        }}
                      >
                        {item.improvement}
                      </Typography>

                    </Box>

                  </Box>

                </GlassCard>

              </motion.div>
            );
          }
        )}

        {/* DOWNLOAD BUTTON */}
        <Box
          sx={{
            marginTop: 5,

            display: "flex",

            justifyContent: "center",
          }}
        >

          <GlowButton
            variant="contained"

            onClick={handleDownloadPDF}

            sx={{
              minWidth: "240px",

              height: "56px",

              fontSize: "1rem",
            }}
          >
            Download PDF Report
          </GlowButton>

        </Box>

      </PageContainer>
    </>
  );
}