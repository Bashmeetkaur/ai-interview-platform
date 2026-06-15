"use client";

import Link from "next/link";

import {
  useEffect,
  useState,
} from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  useTheme,
} from "@mui/material";

import { motion } from "framer-motion";

import LightModeIcon from
"@mui/icons-material/LightMode";

import DarkModeIcon from
"@mui/icons-material/DarkMode";

import {
  useThemeContext,
} from "../context/ThemeContext";

import GlowButton from "../components/ui/GlowButton";

export default function Navbar() {

  // HYDRATION FIX
  const [mounted, setMounted] =
    useState(false);

  // LOGIN STATE
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  // USER NAME
  const [userName, setUserName] =
    useState("");

  const { mode, toggleTheme, } = useThemeContext();

  const theme = useTheme();
  
  useEffect(() => {

    setMounted(true);

    const token =
      localStorage.getItem(
        "token"
      );

    const storedName =
      localStorage.getItem(
        "userName"
      );

    setUserName(
      storedName || ""
    );

    setIsLoggedIn(!!token);

  }, []);

  // PREVENT HYDRATION ERROR
  if (!mounted) return null;

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "userName"
    );

    window.location.href =
      "/";
  };

  return (
    <AppBar
      sx={{

        position: "fixed",

        top: 0,
        left: 0,

        width: "100%",

        zIndex: 999,

        background:
          theme.palette.custom.navbar,

        backdropFilter:
          "blur(18px)",

        borderBottom:
          `1px solid ${theme.palette.custom.border}`,

        boxShadow:
          mode === "dark"
            ? "0 8px 30px rgba(0,0,0,0.25)"
            : "0 8px 30px rgba(15,23,42,0.06)",

        transition:
          "all 0.35s ease",

        paddingX: {
          xs: 1,
          sm: 2,
          md: 4,
        },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",

          justifyContent:
            "space-between",

          minHeight: {
            xs: "72px",
            md: "80px",
          },
        }}
      >

{/* LOGO */}
<motion.div
  initial={{
    opacity: 0,
    y: -10,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
>
  <Link
    href={
      typeof window !== "undefined" &&
      localStorage.getItem("token")
        ? "/dashboard"
        : "/"
    }
    style={{
      textDecoration:
        "none",
    }}
  >
    <Typography
      variant="h5"
      sx={{

        fontWeight: 800,

        background:
          theme.palette.custom.gradient,

        WebkitBackgroundClip:
          "text",

        WebkitTextFillColor:
          "transparent",

        letterSpacing: "0.5px",

        cursor: "pointer",

        fontSize: {
          xs: "1.7rem",
          md: "2rem",
        },
        
      }}
    >
      AI Interview
    </Typography>
  </Link>
</motion.div>

        {/* RIGHT SIDE */}
        <Box
          sx={{
            display: "flex",

            gap: {
            xs: 1,
            md: 2,
          },
          }}
        >

        {/* THEME TOGGLE */}
        <IconButton
          onClick={toggleTheme}

          sx={{

            color: "#06b6d4",

            background:
              theme.palette.custom.cardBg,

            border:
              `1px solid ${theme.palette.custom.border}`,

            backdropFilter:
              "blur(12px)",

            transition:
              "all 0.3s ease",

            "&:hover": {

              background:
                theme.palette.custom.glow,

              transform:
                "translateY(-2px)",
            },
          }}
        >
          {mode === "dark" ? (
            <LightModeIcon />
          ) : (
            <DarkModeIcon />
          )}
        </IconButton>



          {/* USER NAME */}
         {isLoggedIn && (
            <Typography
            sx={{

              color:
                theme.palette.text.secondary,

              fontWeight: 600,

              fontSize: {
                xs: "0.75rem",
                md: "0.95rem",
              },

              maxWidth: {
                xs: "70px",
                sm: "120px",
              },

              overflow: "hidden",

              textOverflow: "ellipsis",

              whiteSpace: "nowrap",
            }}
            >
              Hi, {userName}
            </Typography>
          )}

          {isLoggedIn ? (
            <>

              {/* DASHBOARD */}
              <Link
                href="/dashboard"
                style={{
                  textDecoration:
                    "none",
                }}
              >
                <Button
                sx={{

                  color:
                    theme.palette.text.secondary,

                  fontWeight: 600,

                  borderRadius: "12px",

                  "&:hover": {

                    color:
                      theme.palette.primary.main,

                    background:
                      theme.palette.custom.glow,
                  },
                }}
                >
                  Dashboard
                </Button>
              </Link>

              {/* LOGOUT */}
              <Button
                onClick={
                  handleLogout
                }
                sx={{

                background:
                  theme.palette.custom.gradient,

                color: "#fff",

                paddingX: 3,

                borderRadius: "14px",

                fontWeight: 700,

                textTransform: "none",

                boxShadow:
                  mode === "dark"
                    ? "0 10px 30px rgba(124,77,255,0.35)"
                    : "0 10px 25px rgba(59,130,246,0.18)",

                transition:
                  "all 0.3s ease",

                "&:hover": {

                  transform:
                    "translateY(-2px)",

                  boxShadow:
                    mode === "dark"
                      ? "0 15px 40px rgba(0,229,255,0.22)"
                      : "0 15px 40px rgba(59,130,246,0.22)",
                },
              }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>

              {/* LOGIN */}
              <Link
                href="/login"
                style={{
                  textDecoration:
                    "none",
                }}
              >
                <Button
                sx={{

                  background:
                    theme.palette.custom.gradient,

                  color: "#ffffff",

                  paddingX: 3,

                  borderRadius: "14px",

                  fontWeight: 700,

                  textTransform: "none",

                  boxShadow:
                    mode === "dark"
                      ? "0 10px 30px rgba(124,77,255,0.35)"
                      : "0 10px 25px rgba(59,130,246,0.18)",

                  transition:
                    "all 0.3s ease",

                  "&:hover": {

                    transform:
                      "translateY(-2px)",

                    boxShadow:
                      mode === "dark"
                        ? "0 15px 40px rgba(0,229,255,0.22)"
                        : "0 15px 40px rgba(59,130,246,0.22)",
                  },
                }}
                >
                  Login
                </Button>
              </Link>

              {/* SIGNUP */}
              <Link
                href="/signup"
                style={{
                  textDecoration:
                    "none",
                }}
              >
                <Button
                  sx={{
                    background:
                      "linear-gradient(135deg,#7c4dff,#00e5ff)",

                    color: "#ffffff",

                    borderRadius:
                      "12px",

                    paddingX: 3,

                    fontWeight: 700,

                    textTransform:
                      "none",

                    boxShadow:
                      "0 0 20px rgba(124,77,255,0.4)",
                  }}
                >
                  Get Started
                </Button>
              </Link>

            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}