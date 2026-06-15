"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import {
  Typography,
  Box,
} from "@mui/material";

import { motion } from "framer-motion";

import { toast } from "react-toastify";

import {
  signup,
} from "../services/api";

import Navbar from
"../components/Navbar";

import PageContainer from
"../components/layout/PageContainer";

import GlowButton from
"../components/ui/GlowButton";

import SectionTitle from
"../components/common/SectionTitle";

import GlassCard from
"../components/ui/GlassCard";

import GlowInput from
"../components/ui/GlowInput";

import AnimatedBackground from
"../components/ui/AnimatedBackground";

export default function Signup() {

  const router = useRouter();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSignup = async () => {

    const data = await signup({
      name,
      email,
      password,
    });

    if (data.token) {

      localStorage.setItem(
        "token",
        data.token
      );

      toast.success(
        "Signup successful"
      );

      router.push("/login");

    } else {

      toast.error(
        data.message || "Signup failed"
      );
    }
  };

  return (
    <>
      <Navbar />

      <AnimatedBackground />

      <PageContainer>
        <Box
          sx={{
            display: "flex",

            justifyContent: "center",

            alignItems: "center",

            minHeight: {
              xs: "calc(100vh - 120px)",
              md: "90vh",
            },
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
              duration: 0.6,
            }}

            style={{
              width: "100%",
              maxWidth: "520px",
            }}
          >
            <GlassCard
              sx={{
                padding: {
                  xs: 4,
                  md: 5,
                },

                position: "relative",

                overflow: "hidden",

                border:
                  "1px solid rgba(255,255,255,0.08)",

                backdropFilter:
                  "blur(24px)",
              }}
            >
              {/* CYAN GLOW */}
              <Box
                sx={{
                  position: "absolute",

                  width: 240,
                  height: 240,

                  background:
                    "rgba(0,229,255,0.12)",

                  borderRadius: "50%",

                  filter: "blur(100px)",

                  bottom: -80,
                  left: -80,

                  zIndex: 0,
                }}
              />

              {/* PURPLE GLOW */}
              <Box
                sx={{
                  position: "absolute",

                  width: 220,
                  height: 220,

                  background:
                    "rgba(124,77,255,0.12)",

                  borderRadius: "50%",

                  filter: "blur(90px)",

                  top: -70,
                  right: -70,

                  zIndex: 0,
                }}
              />

              <Box
                sx={{
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {/* BRANDING */}
                <Typography
                  sx={{
                    color: "#7c4dff",

                    fontWeight: 700,

                    letterSpacing: 1.8,

                    marginBottom: 1,

                    textTransform: "uppercase",

                    fontSize: "0.85rem",
                  }}
                >
                  Join The Future
                </Typography>

                <SectionTitle>
                  Create Account
                </SectionTitle>

                <Typography
                  sx={{
                    color: "#94a3b8",

                    marginBottom: 4,

                    marginTop: -2,

                    lineHeight: 1.7,
                  }}
                >
                  Start practicing AI-powered
                  interviews with futuristic
                  evaluation, analytics, and
                  personalized insights.
                </Typography>

                {/* INPUTS */}
                <GlowInput
                  label="Full Name"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                />

                <GlowInput
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                />

                <GlowInput
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                />

                {/* SIGNUP BUTTON */}
                <GlowButton
                  fullWidth
                  sx={{
                    marginTop: 4,

                    height: "54px",

                    fontSize: "1rem",
                  }}
                  onClick={handleSignup}
                >
                  Create Account
                </GlowButton>

                {/* FOOTER */}
                <Typography
                  sx={{
                    textAlign: "center",

                    color: "#94a3b8",

                    marginTop: 3,

                    fontSize: "0.95rem",
                  }}
                >
                  Already have an account?{" "}

                  <span
                    onClick={() =>
                      router.push(
                        "/login"
                      )
                    }
                    style={{
                      color: "#00e5ff",

                      cursor: "pointer",

                      fontWeight: 700,
                    }}
                  >
                    Login
                  </span>
                </Typography>
              </Box>
            </GlassCard>
          </motion.div>
        </Box>
      </PageContainer>
    </>
  );
}