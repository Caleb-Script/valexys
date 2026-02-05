"use client";

import React from "react";

import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "@/theme/theme";
import { DeviceProvider } from "./DeviceProvider";

type ProviderProps = { children: React.ReactNode };

export default function Provider({ children }: ProviderProps) {
  return (
    <DeviceProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </DeviceProvider>
  );
}
