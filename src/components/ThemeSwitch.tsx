"use client";

import { useTheme } from "next-themes";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() =>
        setTheme(theme === "dark" ? "light" : "dark")
      }
      className="
        p-2 rounded-full
        border border-gray-300 dark:border-gray-700
        bg-gray-100 dark:bg-gray-800
        hover:bg-gray-200 dark:hover:bg-gray-700
        transition-colors
      "
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}