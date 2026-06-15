"use client";

import {
  TextField,
} from "@mui/material";

import {
  useTheme,
} from "@mui/material/styles";

import {
  useThemeContext,
} from "../../context/ThemeContext";

export default function GlowInput(
  props
) {

  const { mode } =
    useThemeContext();

  const theme = useTheme();

  return (

    <TextField

      fullWidth

      variant="outlined"

      {...props}

      sx={{

        marginTop: 2,

        "& .MuiOutlinedInput-root": {

          borderRadius: "18px",

          background:
            mode === "dark"
              ? "rgba(15,23,42,0.72)"
              : "rgba(255,255,255,0.82)",

          backdropFilter:
            "blur(16px)",

          color:
            theme.palette.text.primary,

          fontSize: "1rem",

          transition:
            "all 0.3s ease",

          boxShadow:
            mode === "dark"
              ? "0 4px 20px rgba(0,0,0,0.18)"
              : "0 4px 18px rgba(15,23,42,0.06)",

          "& fieldset": {

            borderColor:
              mode === "dark"
                ? "rgba(255,255,255,0.08)"
                : "rgba(15,23,42,0.08)",

            transition:
              "all 0.3s ease",
          },

          "&:hover": {

            background:
              mode === "dark"
                ? "rgba(15,23,42,0.92)"
                : "rgba(255,255,255,0.95)",

            boxShadow:
              mode === "dark"
                ? "0 0 25px rgba(124,77,255,0.18)"
                : "0 0 20px rgba(124,77,255,0.10)",
          },

          "&:hover fieldset": {
            borderColor:
              "#7c4dff",
          },

          "&.Mui-focused": {

            background:
              mode === "dark"
                ? "rgba(15,23,42,0.96)"
                : "rgba(255,255,255,1)",

            boxShadow:
              mode === "dark"
                ? `
                  0 0 0 1px rgba(0,229,255,0.2),
                  0 0 25px rgba(0,229,255,0.22)
                `
                : `
                  0 0 0 1px rgba(124,77,255,0.15),
                  0 0 24px rgba(124,77,255,0.12)
                `,
          },

          "&.Mui-focused fieldset": {
            borderColor:
              mode === "dark"
                ? "#00e5ff"
                : "#7c4dff",
          },

          "& input": {
            padding:
              "15px 16px",

            color:
              theme.palette.text.primary,
          },

          "& textarea": {
            padding:
              "8px 4px",

            color:
              theme.palette.text.primary,
          },
        },

        "& .MuiInputLabel-root": {

          color:
            theme.palette.text.secondary,

          fontWeight: 500,

          transition:
            "0.3s ease",
        },

        "& .MuiInputLabel-root.Mui-focused": {
          color:
            mode === "dark"
              ? "#00e5ff"
              : "#7c4dff",
        },

        "& .MuiInputBase-input": {

          color:
            theme.palette.text.primary,
        },

        "& .MuiSvgIcon-root": {

          color:
            theme.palette.text.secondary,
        },

        ...props.sx,
      }}
    />
  );
}