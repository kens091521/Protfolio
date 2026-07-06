"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeSwitch } from "./ThemeSwitch";

interface HeaderProps {
  hideMode?: boolean;
  isHome?: boolean;
}

export default function Header({ hideMode = false, isHome = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={` top-0 left-0 w-full z-50 transition-all duration-300
        ${
          scrolled || hideMode
            ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur shadow"
            : "bg-transparent"
        }

        ${hideMode ? "" : "fixed"}
      `}
    >
    
    
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-white dark:text-white">
          <Link
            href="/"
            className={`font-bold ${scrolled || hideMode ? 'text-gray-900 dark:text-white' : 'text-white dark:text-white'}`}
          >
            <img src="/favicon.png" alt="favicon" className="inline-block w-6 h-6 mr-2 " />
            Ken
          </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className={`text-base font-medium ${scrolled || hideMode ? 'text-gray-700 dark:text-gray-200' : 'text-white dark:text-white'} hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
          >
            Home
          </Link>
          <Link
            href="/resume"
            className={`text-base font-medium ${scrolled || hideMode ? 'text-gray-700 dark:text-gray-200' : 'text-white dark:text-white'} hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
          >
            Resume
          </Link>
          <Link
            href="/project"
            className={`text-base font-medium ${scrolled || hideMode ? 'text-gray-700 dark:text-gray-200' : 'text-white dark:text-white'} hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
          >
            Projects
          </Link>
          <ThemeSwitch />
        </div>
      </nav>
        {isHome && (
        <div className="flex "
          style={{ justifyContent: "space-evenly", fontStyle: "italic", fontWeight: 50, paddingBottom: 10 }}>
          <Link
            href="#about"
            className={`${scrolled || hideMode ? 'text-gray-700 dark:text-gray-200' : 'text-white dark:text-white'} hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
          >
            About
          </Link>
          <Link
            href="#skills"
            className={`${scrolled || hideMode ? 'text-gray-700 dark:text-gray-200' : 'text-white dark:text-white'} hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
          >
            Skills
          </Link>
          <Link
            href="#education"
            className={`${scrolled || hideMode ? 'text-gray-700 dark:text-gray-200' : 'text-white dark:text-white'} hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}
          >
            Education
          </Link>
        </div>
      )}
    </div>
  );
}
