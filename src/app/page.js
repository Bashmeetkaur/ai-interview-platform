"use client";

import { useRouter } from "next/navigation";

import {
  Box,
  Typography,
  Grid,
} from "@mui/material";

import { motion } from "framer-motion";

import Navbar from "./components/Navbar";

import PageContainer from
"./components/layout/PageContainer";

import GlowButton from
"./components/ui/GlowButton";

import GlassCard from
"./components/ui/GlassCard";

import AnimatedBackground from
"./components/ui/AnimatedBackground";

export default function Home() {

  const router = useRouter();

  const features = [
    {
      title: "AI Evaluation",
      desc:
        "Get realistic AI-powered interview feedback with scores and improvements.",
    },

    {
      title: "Difficulty Levels",
      desc:
        "Practice Easy, Medium, and Hard interviews for multiple roles.",
    },

    {
      title: "Interview Analytics",
      desc:
        "Track your interview history, scores, and overall performance growth.",
    },

    {
      title: "Resume Anytime",
      desc:
        "Save progress and continue interviews whenever you want.",
    },
  ];

  return (
    <>
      <Navbar />

      <AnimatedBackground />

      <PageContainer>

        {/* HERO SECTION */}
        <Box
          sx={{
            minHeight: "90vh",

            display: "flex",

            flexDirection: "column",

            justifyContent: "center",

            alignItems: "center",

            textAlign: "center",
          }}
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.7,
            }}
          >
            <Typography
              sx={{
                color: "#00e5ff",

                fontWeight: 700,

                letterSpacing: 2,

                textTransform:
                  "uppercase",

                fontSize: "0.9rem",

                marginBottom: 2,
              }}
            >
              AI Powered Interview Platform
            </Typography>

            <Typography
              sx={{
                fontSize: {
                  xs: "2.8rem",
                  md: "5rem",
                },

                fontWeight: 900,

                lineHeight: 1.1,

                background:
                  "linear-gradient(179deg,#eef2f7,#7c4dff,#00e5ff)",

                WebkitBackgroundClip:
                  "text",

                WebkitTextFillColor:
                  "transparent",

                maxWidth: "1000px",

                margin: "0 auto",
              }}
            >
              Ace Your Interviews
              With AI
            </Typography>

            <Typography
              sx={{
                color: "#224372",

                fontSize: "1.2rem",

                maxWidth: "760px",

                margin: "30px auto",

                lineHeight: 1.8,
              }}
            >
              Practice technical and
              behavioral interviews with
              AI-generated questions,
              realistic evaluation,
              intelligent feedback,
              and futuristic analytics.
            </Typography>

            {/* BUTTONS */}
            <Box
              sx={{
                display: "flex",

                gap: 3,

                justifyContent: "center",

                flexWrap: "wrap",

                marginTop: 4,
              }}
            >
              <GlowButton
                sx={{
                  minWidth: "220px",

                  height: "56px",

                  fontSize: "1rem",
                }}

                onClick={() =>
                  router.push("/signup")
                }
              >
                Get Started
              </GlowButton>

              <GlowButton
                variant="outlined"

                sx={{
                  minWidth: "220px",

                  height: "56px",

                  fontSize: "1rem",

                  background:
                    "transparent",

                  border:
                    "1px solid rgba(28, 225, 235, 0.2)",

                  boxShadow: "none",
                }}

                onClick={() =>
                  router.push("/login")
                }
              >
                Login
              </GlowButton>
            </Box>
          </motion.div>
        </Box>

        {/* FEATURES */}
<Box
  sx={{
    paddingBottom: 10,
  }}
>
  <Typography
    sx={{
      textAlign: "center",

      fontSize: {
        xs: "2rem",
        md: "3rem",
      },

      fontWeight: 800,

      background:
        "linear-gradient(179deg,#eef2f7,#7c4dff,#00e5ff)",

      WebkitBackgroundClip: "text",

      WebkitTextFillColor: "transparent",

      marginBottom: 6,
    }}
  >
    Why Choose Our Platform?
  </Typography>

  <Grid
    container
    spacing={4}
  >
    {features.map(
      (feature, index) => (

    <Grid
      key={index}

      size={{
        xs: 12,
        md: 6,
      }}
    >
          <motion.div
            whileHover={{
              y: -8,
            }}

            style={{
              width: "100%",
            }}
          >
            <GlassCard
              sx={{
                padding: 4,

                width: "100%",

                minHeight: "220px",

                display: "flex",

                flexDirection: "column",

                justifyContent: "center",

                transition: "0.3s",
              }}
            >
              <Typography
                variant="h5"

                sx={{
                  background:
                    "linear-gradient(179deg,#eef2f7,#7c4dff,#00e5ff)",

                  WebkitBackgroundClip:
                    "text",

                  WebkitTextFillColor:
                    "transparent",

                  fontWeight: 700,

                  marginBottom: 2,
                }}
              >
                {feature.title}
              </Typography>

              <Typography
                sx={{
                  color: "#cbd5e1",

                  lineHeight: 1.8,

                  fontSize: "1rem",
                }}
              >
                {feature.desc}
              </Typography>
            </GlassCard>
          </motion.div>
        </Grid>
      )
    )}
  </Grid>
</Box>




    



        {/* CTA SECTION */}
        <GlassCard
          sx={{
            padding: {
              xs: 4,
              md: 6,
            },

            textAlign: "center",

            marginBottom: 8,
          }}
        >
          <Typography
            sx={{
              fontSize: {
                xs: "2rem",
                md: "3rem",
              },

              fontWeight: 800,

              color: "#00e5ff",

              marginBottom: 3,
            }}
          >
            Ready To Crack
            Your Next Interview?
          </Typography>

          <Typography
            sx={{
              color: "#94a3b8",

              maxWidth: "700px",

              margin:
                "0 auto 40px auto",

              lineHeight: 1.8,
            }}
          >
            Start practicing with AI,
            improve your confidence,
            and build interview skills
            that actually matter.
          </Typography>

          <GlowButton
            sx={{
              minWidth: "240px",

              height: "56px",

              fontSize: "1rem",
            }}

            onClick={() =>
              router.push("/signup")
            }
          >
            Start Practicing Now
          </GlowButton>
        </GlassCard>
      </PageContainer>
    </>
  );
}