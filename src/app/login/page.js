"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import {
  IconButton,
  InputAdornment,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import {
  Typography,
  Box,
  Divider,
  useTheme,
} from "@mui/material";

import { motion } from "framer-motion";

import { toast } from "react-toastify";

import {
  login,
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

export default function Login() {

  const router = useRouter();

  const theme = useTheme();

  const isDark =
    theme.palette.mode === "dark";

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
  useState(false);

  const handleLogin = async () => {

    const data = await login({
      email,
      password,
    });

    if (data.token) {

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "userName",
        data.name
      );

      toast.success(
        "Login successful"
      );

      router.push("/dashboard");

    } else {

      toast.error(
        data.message || "Login failed"
      );
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* BACKGROUND */}
      <AnimatedBackground />

      <PageContainer>

        <Box
          sx={{
            display: "flex",

            justifyContent: "center",

            alignItems: "center",

            minHeight: "85vh",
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
              maxWidth: "540px",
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
              }}
            >

              {/* TOP GLOW */}
              <Box
                sx={{
                  position: "absolute",

                  width: 220,
                  height: 220,

                  background: isDark
                    ? "rgba(124,77,255,0.18)"
                    : "rgba(124,77,255,0.10)",

                  borderRadius: "50%",

                  filter: "blur(90px)",

                  top: -80,
                  right: -80,

                  zIndex: 0,
                }}
              />

              {/* BOTTOM GLOW */}
              <Box
                sx={{
                  position: "absolute",

                  width: 180,
                  height: 180,

                  background: isDark
                    ? "rgba(0,229,255,0.12)"
                    : "rgba(0,229,255,0.08)",

                  borderRadius: "50%",

                  filter: "blur(80px)",

                  bottom: -60,
                  left: -60,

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

                {/* BADGE */}
                <Box
                  sx={{
                    display: "inline-flex",

                    alignItems: "center",

                    padding:
                      "8px 16px",

                    borderRadius:
                      "999px",

                    marginBottom: 3,

                    background: isDark
                      ? "rgba(0,229,255,0.10)"
                      : "rgba(6,182,212,0.10)",

                    border: isDark
                      ? "1px solid rgba(0,229,255,0.18)"
                      : "1px solid rgba(6,182,212,0.14)",
                  }}
                >

                  <Typography
                    sx={{
                      color: isDark
                        ? "#22d3ee"
                        : "#0891b2",

                      fontWeight: 700,

                      letterSpacing: 1,

                      textTransform:
                        "uppercase",

                      fontSize: "0.75rem",
                    }}
                  >
                    AI Powered Platform
                  </Typography>

                </Box>

                {/* TITLE */}
                <SectionTitle>
                  Welcome Back
                </SectionTitle>

                {/* SUBTITLE */}
                <Typography
                  sx={{
                    color: isDark
                      ? "#94a3b8"
                      : "#64748b",

                    marginBottom: 4,

                    marginTop: -1,

                    fontSize: "1rem",

                    lineHeight: 1.8,
                  }}
                >
                  Continue your AI interview
                  preparation journey and
                  track your performance
                  insights.
                </Typography>

                {/* INPUTS */}
                <Box
                  sx={{
                    display: "flex",

                    flexDirection:
                      "column",

                    gap: 1,
                  }}
                >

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
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                   slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() =>
                                setShowPassword((prev) => !prev)
                              }
                              edge="end"
                              aria-label={
                                showPassword
                                  ? "Hide password"
                                  : "Show password"
                              }
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />

                </Box>


                {/* FORGOT PASSWORD LINK */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginTop: 1,
                  }}
                >
                  <Typography
                    onClick={() => router.push("/forgot-password")}
                    sx={{
                      color: isDark ? "#22d3ee" : "#0891b2",
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      transition: "0.3s ease",

                      "&:hover": {
                        opacity: 0.8,
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Forgot Password?
                  </Typography>
                </Box>


                {/* BUTTON */}
                <GlowButton
                  fullWidth

                  sx={{
                    marginTop: 4,

                    height: "56px",

                    fontSize: "1rem",

                    fontWeight: 700,
                  }}

                  onClick={handleLogin}
                >
                  Login to Dashboard
                </GlowButton>

                {/* DIVIDER */}
                <Divider
                  sx={{
                    marginY: 4,

                    borderColor: isDark
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(15,23,42,0.08)",
                  }}
                />

                {/* FOOTER */}
                <Typography
                  sx={{
                    textAlign: "center",

                    color: isDark
                      ? "#94a3b8"
                      : "#64748b",

                    fontSize: "0.96rem",
                  }}
                >
                  Don&apos;t have an
                  account?
                  {" "}

                  <Box
                    component="span"

                    onClick={() =>
                      router.push(
                        "/signup"
                      )
                    }

                    sx={{
                      color: isDark
                        ? "#22d3ee"
                        : "#0891b2",

                      cursor: "pointer",

                      fontWeight: 700,

                      transition:
                        "0.3s ease",

                      "&:hover": {
                        opacity: 0.8,
                      },
                    }}
                  >
                    Create Account
                  </Box>

                </Typography>

              </Box>

            </GlassCard>

          </motion.div>

        </Box>

      </PageContainer>
    </>
  );
}