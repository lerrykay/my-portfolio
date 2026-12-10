"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GithubActivity from "@/components/GithubActivity";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import { projects } from "@/data/projects";

export default function Home() {
  const filters = ["All", "Frontend", "Backend", "Full Stack", "Engineering"];

  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category.includes(activeFilter));

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
        >
          {/* Technical Background */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            <div className="absolute right-[-10%] top-[15%] h-72 w-72 rounded-full border border-current opacity-[0.04]" />

            <div className="absolute bottom-[10%] left-[-8%] h-64 w-64 rounded-full border border-current opacity-[0.04]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <div className="max-w-4xl">
              {/* Available for Hire */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-4 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>

                <span>Available for Hire</span>
              </motion.div>

              {/* Professional Label */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground"
              >
                Mechatronics Engineer · Software Developer
              </motion.p>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-3xl text-5xl font-bold tracking-[-0.03em] text-emerald-600 sm:text-6xl lg:text-7xl dark:text-emerald-400"
              >
                Adeniyi Olalekan
              </motion.h1>

              {/* Accent Line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-6 h-px bg-foreground/30"
              />

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl"
              >
                Developing scalable, high-performance web applications using
                modern technologies and industry best practices. Focused on
                building efficient, maintainable solutions with an emphasis on
                clean architecture, functionality, and exceptional user
                experiences.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="mt-9 flex flex-wrap gap-4"
              >
                <a
                  href="#projects"
                  className="rounded-lg bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:opacity-90"
                >
                  View My Work
                </a>

                <a
                  href="#contact"
                  className="rounded-lg border px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-muted"
                >
                  Message Me
                </a>
              </motion.div>

              {/* Technical Detail */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-3 border-t pt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                <span>Software</span>
                <span>Embedded Systems</span>
                <span>Automation</span>
                <span>Engineering</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About */}
        <About />

        {/* Education */}
        <Education />

        {/* Experience */}
        <Experience />

        {/* Tech Stack */}
        <TechStack />

        {/* Projects */}
        <section
          id="projects"
          className="relative overflow-hidden px-6 py-24 sm:py-32"
        >
          {/* Projects Background */}
          <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]">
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
            {/* Section Heading */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 sm:text-4xl">
                Projects
              </h2>

              <p className="mt-3 max-w-2xl text-muted-foreground">
                A selection of projects I&apos;ve built while developing my
                software engineering and engineering skills.
              </p>
            </div>

            {/* Project Filters */}
            <div className="mt-10 flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    activeFilter === filter
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-border bg-background text-muted-foreground hover:border-emerald-600 hover:text-emerald-600"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Project Grid */}
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                  />
                ))
              ) : (
                <p className="col-span-full py-10 text-center text-muted-foreground">
                  No projects found in this category.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* GitHub Contributions */}
        <GithubActivity />

        {/* Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
