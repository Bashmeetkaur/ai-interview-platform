"use client";

import { useEffect, useState } from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import { toast } from "react-toastify";

import {
  Typography,
  Box,
  LinearProgress,
  Stack,
  Chip,
  Divider,
  useTheme,
} from "@mui/material";

import { motion } from "framer-motion";

import Navbar from "../../components/Navbar";

import {
  submitInterview,
  saveInterviewProgress,
} from "../../services/api";

import PageContainer from
"../../components/layout/PageContainer";

import GlowButton from
"../../components/ui/GlowButton";

import GlassCard from
"../../components/ui/GlassCard";

import GlowInput from
"../../components/ui/GlowInput";

import AnimatedBackground from
"../../components/ui/AnimatedBackground";

export default function InterviewPage() {

  const { id } = useParams();

  const router = useRouter();

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  const [interview, setInterview] =
    useState(null);

  const [answers, setAnswers] =
    useState([]);

  const [
    showResumeScreen,
    setShowResumeScreen,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    const fetchInterview =
      async () => {

        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) {

          router.push("/login");

          return;
        }

        try {

          const res = await fetch(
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

          if (
            data.answers &&
            data.answers.length > 0
          ) {

            setAnswers(
              data.answers
            );

            if (
              data.status ===
              "started"
            ) {

              setShowResumeScreen(
                true
              );
            }

          } else {

            setAnswers(
              data.questions.map(
                (q) => ({
                  question:
                    q.question,
                  answer: "",
                })
              )
            );
          }

        } catch (error) {

          toast.error(
            "Failed to load interview"
          );
        }
      };

    fetchInterview();

  }, [id, router]);

  const handleChange = (
    index,
    value
  ) => {

    const updated = [...answers];

    updated[index].answer =
      value;

    setAnswers(updated);
  };

  const handleSaveProgress =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const data =
          await saveInterviewProgress(
            id,
            answers,
            token
          );

        if (data.message) {

          toast.success(
            "Progress saved"
          );
        }

      } catch (error) {

        toast.error(
          "Failed to save progress"
        );
      }
    };

  const handleSubmit =
    async () => {

      try {

        setLoading(true);

        const token =
          localStorage.getItem(
            "token"
          );

        const data =
          await submitInterview(
            id,
            answers,
            token
          );

        if (
          data.status ===
          "completed"
        ) {

          toast.success(
            "Interview submitted"
          );

          router.push(
            `/results/${id}`
          );

        } else {

          toast.error(
            "Submission failed"
          );
        }

      } catch (error) {

        toast.error(
          "Something went wrong"
        );

      } finally {

        setLoading(false);
      }
    };

  const handleCancelInterview =
    async () => {

      const confirmCancel =
        confirm(
          "Are you sure you want to cancel this interview?"
        );

      if (!confirmCancel)
        return;

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/interviews/${id}`,
          {
            method: "DELETE",

            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        const data =
          await res.json();

        if (data.message) {

          toast.success(
            "Interview cancelled"
          );

          router.push(
            "/dashboard"
          );
        }

      } catch (error) {

        toast.error(
          "Failed to cancel interview"
        );
      }
    };

  if (showResumeScreen) {

    return (
      <>
        <Navbar />

        <AnimatedBackground />

        <PageContainer>

          <Box
            sx={{
              minHeight: "85vh",

              display: "flex",

              justifyContent:
                "center",

              alignItems: "center",
            }}
          >

            <GlassCard
              sx={{
                width: "100%",

                maxWidth: "560px",

                padding: {
                  xs: 4,
                  md: 5,
                },

                textAlign: "center",
              }}
            >

              <Box
                sx={{
                  width: 90,
                  height: 90,

                  borderRadius: "28px",

                  margin: "0 auto",

                  marginBottom: 3,

                  display: "flex",

                  alignItems: "center",

                  justifyContent:
                    "center",

                  background: isDark
                    ? `
                      linear-gradient(
                        135deg,
                        rgba(124,77,255,0.20),
                        rgba(0,229,255,0.14)
                      )
                    `
                    : `
                      linear-gradient(
                        135deg,
                        rgba(124,77,255,0.12),
                        rgba(6,182,212,0.10)
                      )
                    `,

                  border: isDark
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid rgba(15,23,42,0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "2rem",
                  }}
                >
                  🚀
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: {
                    xs: "2rem",
                    md: "2.5rem",
                  },

                  fontWeight: 800,

                  marginBottom: 2,

                  background: isDark
                    ? "linear-gradient(135deg,#ffffff,#cbd5e1)"
                    : "linear-gradient(135deg,#0f172a,#475569)",

                  WebkitBackgroundClip:
                    "text",

                  WebkitTextFillColor:
                    "transparent",
                }}
              >
                Resume Interview
              </Typography>

              <Typography
                sx={{
                  color: isDark
                    ? "#94a3b8"
                    : "#475569",

                  lineHeight: 1.8,

                  marginBottom: 4,
                }}
              >
                Your interview progress
                has been saved.
                Continue where you left
                off or cancel this
                interview session.
              </Typography>

              <Stack
                spacing={2}
              >

                <GlowButton
                  fullWidth

                  onClick={() =>
                    setShowResumeScreen(
                      false
                    )
                  }
                >
                  Continue Interview
                </GlowButton>

                <GlowButton
                  fullWidth

                  variant="outlined"

                  onClick={
                    handleCancelInterview
                  }
                >
                  Cancel Interview
                </GlowButton>

              </Stack>

            </GlassCard>

          </Box>

        </PageContainer>
      </>
    );
  }

  if (!interview)
    return null;

  const answeredQuestions =
    answers.filter(
      (a) =>
        a.answer.trim() !== ""
    ).length;

  const progress =
    (
      answeredQuestions /
      interview.questions.length
    ) * 100;

  return (
    <>
      <Navbar />

      <AnimatedBackground />

      <PageContainer>

        {/* HERO */}
        <Box
          sx={{
            marginBottom: 5,
          }}
        >

          <Typography
            sx={{
              color: isDark
                ? "#22d3ee"
                : "#0891b2",

              textTransform:
                "uppercase",

              letterSpacing: 2,

              fontWeight: 700,

              fontSize: "0.9rem",

              marginBottom: 1.5,
            }}
          >
            AI Interview Session
          </Typography>

          <Typography
            sx={{
              fontSize: {
                xs: "2.3rem",
                md: "3.4rem",
              },

              lineHeight: 1.1,

              fontWeight: 900,

              marginBottom: 2,

              background: isDark
                ? `
                  linear-gradient(
                    135deg,
                    #ffffff 0%,
                    #cbd5e1 45%,
                    #94a3b8 100%
                  )
                `
                : `
                  linear-gradient(
                    135deg,
                    #0f172a 0%,
                    #334155 50%,
                    #64748b 100%
                  )
                `,

              WebkitBackgroundClip:
                "text",

              WebkitTextFillColor:
                "transparent",
            }}
          >
            {interview.role}
            {" "}
            Interview
          </Typography>

          <Stack
            direction="row"

            spacing={2}

            flexWrap="wrap"
          >

            <Chip
              label={`Difficulty: ${interview.difficulty}`}

              sx={{
                borderRadius: "12px",

                fontWeight: 700,

                color: isDark
                  ? "#e2e8f0"
                  : "#0f172a",

                background: isDark
                  ? "rgba(124,77,255,0.16)"
                  : "rgba(124,77,255,0.10)",

                border: isDark
                  ? "1px solid rgba(124,77,255,0.20)"
                  : "1px solid rgba(124,77,255,0.12)",
              }}
            />

            <Chip
              label={`${interview.questions.length} Questions`}

              sx={{
                borderRadius: "12px",

                fontWeight: 700,

                color: isDark
                  ? "#e2e8f0"
                  : "#0f172a",

                background: isDark
                  ? "rgba(0,229,255,0.12)"
                  : "rgba(6,182,212,0.10)",

                border: isDark
                  ? "1px solid rgba(0,229,255,0.18)"
                  : "1px solid rgba(6,182,212,0.12)",
              }}
            />

          </Stack>

        </Box>

        {/* PROGRESS CARD */}
        <GlassCard
          sx={{
            padding: {
              xs: 3,
              md: 4,
            },

            marginBottom: 5,
          }}
        >

          <Box
            sx={{
              display: "flex",

              justifyContent:
                "space-between",

              alignItems: "center",

              gap: 2,

              flexWrap: "wrap",

              marginBottom: 2.5,
            }}
          >

            <Box>

              <Typography
                sx={{
                  color: isDark
                    ? "#ffffff"
                    : "#0f172a",

                  fontWeight: 700,

                  fontSize: "1.05rem",

                  marginBottom: 0.5,
                }}
              >
                Interview Progress
              </Typography>

              <Typography
                sx={{
                  color: isDark
                    ? "#94a3b8"
                    : "#64748b",
                }}
              >
                {answeredQuestions}
                {" "}
                of
                {" "}
                {
                  interview.questions
                    .length
                }
                {" "}
                questions answered
              </Typography>

            </Box>

            <Typography
              sx={{
                fontSize: "1.1rem",

                fontWeight: 800,

                color: isDark
                  ? "#22d3ee"
                  : "#0891b2",
              }}
            >
              {Math.round(progress)}%
            </Typography>

          </Box>

          <LinearProgress
            variant="determinate"

            value={progress}

            sx={{
              height: 14,

              borderRadius: "999px",

              backgroundColor: isDark
                ? "rgba(255,255,255,0.06)"
                : "rgba(15,23,42,0.08)",

              "& .MuiLinearProgress-bar": {
                borderRadius: "999px",

                background: isDark
                  ? `
                    linear-gradient(
                      90deg,
                      #7c4dff,
                      #3b82f6,
                      #00e5ff
                    )
                  `
                  : `
                    linear-gradient(
                      90deg,
                      #7c3aed,
                      #4f46e5,
                      #0891b2
                    )
                  `,
              },
            }}
          />

        </GlassCard>

        {/* QUESTIONS */}
        {interview.questions.map(
          (q, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 25,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay:
                  index * 0.08,
              }}
            >

              <GlassCard
                sx={{
                  padding: {
                    xs: 3,
                    md: 4,
                  },

                  marginBottom: 4,
                }}
              >

                {/* QUESTION HEADER */}
                <Box
                  sx={{
                    display: "flex",

                    alignItems: "center",

                    justifyContent:
                      "space-between",

                    gap: 2,

                    flexWrap: "wrap",

                    marginBottom: 3,
                  }}
                >

                  <Box
                    sx={{
                      display: "flex",

                      alignItems: "center",

                      gap: 1.5,
                    }}
                  >

                    <Box
                      sx={{
                        width: 42,
                        height: 42,

                        borderRadius: "14px",

                        display: "flex",

                        alignItems: "center",

                        justifyContent:
                          "center",

                        fontWeight: 800,

                        color: "#ffffff",

                        background: isDark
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
                              #7c3aed,
                              #0891b2
                            )
                          `,
                      }}
                    >
                      {index + 1}
                    </Box>

                    <Typography
                      sx={{
                        color: isDark
                          ? "#22d3ee"
                          : "#0891b2",

                        fontWeight: 700,
                      }}
                    >
                      Interview Question
                    </Typography>

                  </Box>

                  {answers[index]
                    ?.answer
                    ?.trim() ? (

                    <Chip
                      label="Answered"

                      sx={{
                        background:
                          "rgba(34,197,94,0.12)",

                        color: "#22c55e",

                        border:
                          "1px solid rgba(34,197,94,0.18)",

                        fontWeight: 700,
                      }}
                    />

                  ) : (

                    <Chip
                      label="Pending"

                      sx={{
                        background:
                          "rgba(250,204,21,0.10)",

                        color: "#facc15",

                        border:
                          "1px solid rgba(250,204,21,0.18)",

                        fontWeight: 700,
                      }}
                    />

                  )}

                </Box>

                <Divider
                  sx={{
                    marginBottom: 3,

                    borderColor: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(15,23,42,0.08)",
                  }}
                />

                {/* QUESTION */}
                <Typography
                  sx={{
                    color: isDark
                      ? "#f8fafc"
                      : "#0f172a",

                    fontSize: {
                      xs: "1.05rem",
                      md: "1.18rem",
                    },

                    fontWeight: 700,

                    lineHeight: 1.8,

                    marginBottom: 3,
                  }}
                >
                  {q.question}
                </Typography>

                {/* ANSWER INPUT */}
                <GlowInput
                  multiline

                  rows={6}

                  fullWidth

                  placeholder="Write your answer here..."

                  value={
                    answers[index]
                      ?.answer || ""
                  }

                  onChange={(e) =>
                    handleChange(
                      index,
                      e.target.value
                    )
                  }

                  helperText={`${answers[index]?.answer?.length || 0} characters`}
                />

              </GlassCard>

            </motion.div>
          )
        )}

        {/* ACTIONS */}
        <GlassCard
          sx={{
            padding: 3.5,

            marginTop: 5,
          }}
        >

          <Stack
            direction={{
              xs: "column",
              md: "row",
            }}

            spacing={2.5}
          >

            <GlowButton
              onClick={
                handleSaveProgress
              }

              sx={{
                flex: 1,
              }}
            >
              Save Progress
            </GlowButton>

            <GlowButton
              onClick={handleSubmit}

              disabled={loading}

              sx={{
                flex: 1,
              }}
            >
              {loading
                ? "Submitting..."
                : "Submit Interview"}
            </GlowButton>

            <GlowButton
              variant="outlined"

              onClick={
                handleCancelInterview
              }

              sx={{
                flex: 1,
              }}
            >
              Cancel Interview
            </GlowButton>

          </Stack>

        </GlassCard>

      </PageContainer>
    </>
  );
}