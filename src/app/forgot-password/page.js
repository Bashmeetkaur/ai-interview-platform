"use client";

import { useState } from "react";

import {
Typography,
Box,
} from "@mui/material";

import { toast } from "react-toastify";

import Navbar from
"../components/Navbar";

import PageContainer from
"../components/layout/PageContainer";

import GlassCard from
"../components/ui/GlassCard";

import GlowInput from
"../components/ui/GlowInput";

import GlowButton from
"../components/ui/GlowButton";

import AnimatedBackground from
"../components/ui/AnimatedBackground";

export default function ForgotPasswordPage() {

const [email, setEmail] =
useState("");

const [loading, setLoading] =
useState(false);

const handleForgotPassword = async () => {

  try {

    setLoading(true);

    console.log("=================================");
    console.log("FORGOT PASSWORD STARTED");
    console.log("Email:", email);
    console.log(
      "API URL:",
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/forgot-password`
    );

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/forgot-password`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email,
        }),
      }
    );

    console.log("Response Status:", response.status);
    console.log("Response OK:", response.ok);

    const data = await response.json();

    console.log("Response Data:", data);

    if (response.ok) {

      console.log("Reset email sent successfully");

      toast.success(
        "Reset email sent successfully"
      );

    } else {

      console.error(
        "API Error:",
        data
      );

      toast.error(
        data.message || "Failed to send reset email"
      );
    }

  } catch (error) {

    console.error(
      "FETCH ERROR:",
      error
    );

    console.error(
      "Error Message:",
      error.message
    );

    toast.error(
      "Something went wrong"
    );

  } finally {

    console.log(
      "FORGOT PASSWORD FINISHED"
    );

    setLoading(false);
  }
};

return (
<>
  <Navbar />

  <AnimatedBackground />

  <PageContainer>

    <Box
      sx={{
        minHeight: "90vh",

        display: "flex",

        justifyContent:
          "center",

        alignItems: "center",
      }}
    >

      <GlassCard
        sx={{
          padding: 5,

          width: "100%",

          maxWidth: "500px",
        }}
      >

        <Typography
          variant="h4"

          sx={{
            color: "white",

            fontWeight: 800,

            marginBottom: 2,
          }}
        >
          Forgot Password
        </Typography>

        <Typography
          sx={{
            color: "#94a3b8",

            marginBottom: 4,
          }}
        >
          Enter your email address
          to receive a password
          reset link.
        </Typography>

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

        <GlowButton
          fullWidth

          sx={{
            marginTop: 3,
          }}

          onClick={
            handleForgotPassword
          }

          disabled={loading}
        >
          {loading
            ? "Sending..."
            : "Send Reset Link"}
        </GlowButton>

      </GlassCard>

    </Box>

  </PageContainer>

</>

);
}
