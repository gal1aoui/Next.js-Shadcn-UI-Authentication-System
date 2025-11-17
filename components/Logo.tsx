"use client";

import { useTheme } from "@/contexts/ThemeContext";

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <img src="next.svg" alt="" />
  );
}
