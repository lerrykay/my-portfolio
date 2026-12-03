"use client";

import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Code2, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { motion, useReducedMotion } from "framer-motion";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  icon?: React.ElementType;
};

const footerColumns: {
  title: string;
  links: FooterLink[];
}[] = [
  {
    title: "Portfolio",
    links: [
      { label: "Projects", href: "#projects" },
      { label: "About Me", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Tech Stack", href: "#tech-stack" },
    ],
  },
  {
    title: "Journey",
    links: [
      { label: "Education", href: "#education" },
      { label: "Engineering", href: "#experience" },
      { label: "Software", href: "#tech-stack" },
      { label: "GitHub Activity", href: "#github" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "#contact", icon: Mail },
      { label: "Message Me", href: "#contact" },
      { label: "View Projects", href: "#projects" },
      {
        label: "GitHub",
        href: "https://github.com/lerrykay",
        external: true,
        icon: SiGithub,
      },
    ],
  },
  {
    title: "Explore",
    links: [
      {
        label: "GitHub Profile",
        href: "https://github.com/lerrykay",
        external: true,
        icon: SiGithub,
      },
      {
        label: "Professional Experience",
        href: "#experience",
        icon: BriefcaseBusiness,
      },
      {
        label: "Portfolio Home",
        href: "#home",
        icon: Code2,
      },
    ],
  },
];

const easing = [0.22, 1, 0.36, 1] as const;

function AnimatedItem({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 15,
              filter: "blur(6px)",
            }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }
      }
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.6,
        delay,
        ease: easing,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white px-6 py-6 text-gray-900 sm:py-8 dark:bg-zinc-950 dark:text-white">
      {/* Background Design */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Main Footer Container */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 text-white shadow-xl">
          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-emerald-500/6 blur-[100px]"
          />

          {/* Decorative Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />

          {/* Footer Content */}
          <div className="relative z-10 px-6 pb-6 pt-8 sm:px-8 sm:pb-7 sm:pt-9 lg:px-10 lg:pb-7 lg:pt-10">
            {/* Main Content */}
            <div className="grid gap-8 lg:grid-cols-[1.05fr_2fr] lg:gap-12">
              {/* Brand Section */}
              <AnimatedItem>
                <div className="flex h-full flex-col">
                  <Link
                    href="#home"
                    aria-label="Go to homepage"
                    className="group inline-flex w-fit items-center"
                  >
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.05 }}
                      transition={{
                        duration: 0.3,
                        ease: easing,
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500 text-sm font-bold tracking-tight text-white shadow-lg shadow-emerald-500/10"
                    >
                      lk
                    </motion.div>

                    <span className="ml-3 text-lg font-semibold tracking-[-0.04em] text-white">
                      lerrykay
                      <span className="text-emerald-400">.</span>
                    </span>
                  </Link>

                  <p className="mt-4 max-w-90 text-sm leading-6 text-white/50">
                    Mechatronics Engineer and Software Developer building
                    practical digital experiences and exploring
                    engineering-focused solutions.
                  </p>

                  {/* CTA */}
                  <Link
                    href="#contact"
                    className="group mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                  >
                    Let&apos;s Connect
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </AnimatedItem>

              {/* Navigation Columns */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
                {footerColumns.map((column, index) => (
                  <AnimatedItem
                    key={column.title}
                    delay={0.06 * (index + 1)}
                  >
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                        {column.title}
                      </h3>

                      <ul className="mt-4 space-y-2.5">
                        {column.links.map((link) => {
                          const Icon = link.icon;

                          return (
                            <li key={link.label}>
                              {link.external ? (
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors duration-300 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                                >
                                  {Icon && (
                                    <Icon
                                      size={14}
                                      className="shrink-0"
                                    />
                                  )}

                                  <span className="relative">
                                    {link.label}

                                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-emerald-400 transition-all duration-300 group-hover:w-full" />
                                  </span>
                                </a>
                              ) : (
                                <Link
                                  href={link.href}
                                  className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors duration-300 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                                >
                                  {Icon && (
                                    <Icon
                                      size={14}
                                      className="shrink-0"
                                    />
                                  )}

                                  <span className="relative">
                                    {link.label}

                                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-emerald-400 transition-all duration-300 group-hover:w-full" />
                                  </span>
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </AnimatedItem>
                ))}
              </div>
            </div>

            {/* Bottom Section */}
            <AnimatedItem delay={0.25}>
              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  {/* Copyright */}
                  <p className="text-xs text-white/40">
                    © 2026 lerrykay. All rights reserved.
                  </p>

              
                  {/* Back to Top */}
                  <Link
                    href="#home"
                    className="group inline-flex items-center gap-2 text-xs font-medium text-white/50 transition-colors hover:text-emerald-400"
                  >
                    Back to top
                    <ArrowUpRight
                      size={14}
                      className="-rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </AnimatedItem>
          </div>
        </div>
      </div>
    </footer>
  );
}