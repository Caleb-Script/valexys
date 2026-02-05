"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type DeviceType = "mobile" | "tablet" | "desktop";

const BREAKPOINTS = {
  mobile: 600,
  tablet: 900,
};

interface DeviceContextValue {
  device: DeviceType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

const DeviceContext = createContext<DeviceContextValue | undefined>(undefined);

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [device, setDevice] = useState<DeviceType>("desktop");

  useEffect(() => {
    const detect = () => {
      const w = window.innerWidth;

      const next =
        w < BREAKPOINTS.mobile
          ? "mobile"
          : w < BREAKPOINTS.tablet
            ? "tablet"
            : "desktop";

      setDevice((prev) => (prev === next ? prev : next));
    };

    detect();
    window.addEventListener("resize", detect);
    return () => window.removeEventListener("resize", detect);
  }, []);

  const value: DeviceContextValue = {
    device,
    isMobile: device === "mobile",
    isTablet: device === "tablet",
    isDesktop: device === "desktop",
  };

  return (
    <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>
  );
}

export function useDevice(): DeviceContextValue {
  const ctx = useContext(DeviceContext);
  if (!ctx) throw new Error("useDevice must be used within DeviceProvider");
  return ctx;
}
