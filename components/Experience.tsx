
"use client";

import { useState } from "react";

const experiences = [
  {
    id: 1,
    category: "Engineering",
    role: "Engineering Intern",
    company: "Johnny Adex Motors (Nig) Ltd",
    period: "April 2023 — September 2023",
   description:
  "Worked in a Mercedes-Benz vehicle repair and maintenance environment, gaining practical exposure to automotive systems, mechanical components, vehicle servicing and troubleshooting.",
  },
  {
    id: 2,
    category: "Engineering",
    role: "Engineering Intern",
    company: "Oyo State Water Corporation",
    period: "2016",
    description:
      "Gained practical exposure to engineering operations within a public water supply organisation.",
  },
];

const filters = ["All", "Engineering", "Software Development"];

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredExperiences =
    activeFilter === "All"
      ? experiences
      : experiences.filter(
          (experience) => experience.category === activeFilter
        );

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-white px-6 py-10 text-gray-900 sm:py-12 dark:bg-zinc-950 dark:text-white"
    >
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
        {/* Heading */}
        <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
          Professional Experience
        </h2>

        <p className="mt-2 text-muted-foreground">
          Practical experience across engineering and software development.
        </p>

        {/* Filter Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : "border-border bg-transparent text-muted-foreground hover:border-emerald-500 hover:text-emerald-500"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="mt-8">
          {filteredExperiences.length > 0 ? (
            <div className="relative ml-1 border-l border-border pl-7">
              {filteredExperiences.map((experience, index) => (
                <div
                  key={experience.id}
                  className={`relative ${
                    index !== filteredExperiences.length - 1
                      ? "pb-8"
                      : ""
                  }`}
                >
                  <span className="absolute -left-8.25 top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />

                  <h3 className="text-lg font-semibold">
                    {experience.role}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {experience.company}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {experience.period}
                  </p>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {experience.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
              <p className="font-medium">
                
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
