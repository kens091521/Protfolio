"use client";
import Link from "next/link";
import { useTheme } from "next-themes";

export function TopNavBar() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <nav className="w-full flex items-center justify-between px-6 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="text-xl font-bold tracking-wide select-none text-gray-900 dark:text-gray-100">Your Full Name</div>
      <div className="flex items-center gap-6">
        <Link href="/" className="text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
        <Link href="/resume" className="text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Resume</Link>
        <Link href="/project" className="text-base font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</Link>
      </div>
      <button
        aria-label="Toggle dark mode"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="ml-4 p-2 rounded-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        type="button"
      >
        {resolvedTheme === "dark" ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}
