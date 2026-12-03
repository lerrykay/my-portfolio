"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const navLinkStyle =
    "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

  const themeToggle = (
    <button
      type="button"
      role="switch"
      aria-label="Toggle dark mode"
      aria-checked={isDark}
      onClick={toggleTheme}
      disabled={!mounted}
      className={`relative flex h-9 w-17 items-center rounded-full border p-1 transition-colors duration-300 disabled:cursor-not-allowed ${
        isDark
          ? "border-emerald-500 bg-emerald-600"
          : "border-emerald-600/30 bg-emerald-100"
      }`}
    >
      <Sun
        size={16}
        className={`absolute left-2.5 transition-colors ${
          isDark ? "text-white/70" : "text-emerald-700"
        }`}
      />

      <Moon
        size={16}
        className={`absolute right-2.5 transition-colors ${
          isDark ? "text-white" : "text-emerald-700/50"
        }`}
      />

      <span
        className={`relative z-10 h-7 w-7 rounded-full bg-white shadow-md transition-transform duration-300 ${
          isDark ? "translate-x-7.5" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <nav className="fixed left-0 top-0 z-50 w-full px-4 pt-3 sm:px-6">
      {/* Main Navbar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-white/8 bg-background/90 px-5 shadow-sm backdrop-blur-xl sm:px-7">
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          lerrykay.
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          <a href="#projects" className={navLinkStyle}>
            Projects
          </a>

          <a href="#about" className={navLinkStyle}>
            About
          </a>

          <a href="#contact" className={navLinkStyle}>
            Contact
          </a>
        </div>

        {/* Desktop Theme Toggle */}
        <div className="hidden md:flex">
          {themeToggle}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          {themeToggle}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 transition-colors hover:bg-muted"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/8 bg-background/95 px-6 py-5 shadow-lg backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-5">
            <a
              href="#projects"
              onClick={() => setIsOpen(false)}
              className={navLinkStyle}
            >
              Projects
            </a>

            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className={navLinkStyle}
            >
              About
            </a>

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className={navLinkStyle}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}