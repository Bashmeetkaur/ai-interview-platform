import CssBaseline from "@mui/material/CssBaseline";

import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import {
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import "./globals.css";

import ThemeContextProvider from
"./context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title:
    "AI Interview Platform",

  description:
    "AI Powered Mock Interview Platform",
};

export default function RootLayout({
  children,
}) {

  return (

    <html
      lang="en"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
      `}
      data-scroll-behavior="smooth"
    >

      <head>

        {/* PREMIUM FONT */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        <link
          href="
https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap
          "
          rel="stylesheet"
        />

      </head>

      <body>

        <ThemeContextProvider>

          <CssBaseline />

          {children}

          <ToastContainer
            position="top-right"
            autoClose={3000}
          />

        </ThemeContextProvider>

      </body>

    </html>
  );
}