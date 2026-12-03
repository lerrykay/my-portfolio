
"use client";

import Image from "next/image";
import { SiGithub } from "react-icons/si";

export default function GithubActivity() {
  return (
    <section
      id="github"
      className="relative overflow-hidden bg-white px-6 py-8 text-gray-900 sm:py-10 dark:bg-zinc-950 dark:text-white"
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
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            GitHub Activity
          </h2>

          <p className="mt-2 text-muted-foreground">
            A snapshot of my activity and contributions on GitHub.
          </p>
        </div>

        {/* GitHub Card */}
        <div className="w-full max-w-5xl overflow-hidden rounded-xl border bg-background px-5 py-4 shadow-sm sm:px-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_170px] lg:items-center">

            {/* Contribution Graph */}
            <div className="min-w-0">
              {/* GitHub Profile */}
              <div className="mb-3 flex items-center gap-2">
                <SiGithub className="h-5 w-5" />

                <span className="text-sm font-medium text-muted-foreground">
                  @lerrykay
                </span>
              </div>

              {/* GitHub Contribution Chart */}
              <div className="w-full overflow-x-auto">
                <div className="w-fit">
                  <Image
                    src="https://ghchart.rshah.org/2ecc71/lerrykay"
                    alt="GitHub contribution graph for lerrykay"
                    width={650}
                    height={155}
                    unoptimized
                    style={{
                      width: "650px",
                      height: "155px",
                      maxWidth: "none",
                    }}
                  />
                </div>
              </div>

              {/* GitHub Profile Link */}
              <a
                href="https://github.com/lerrykay"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
              >
                View full GitHub profile →
              </a>
            </div>

            {/* Profile Information */}
            <div className="grid grid-cols-2 gap-3 border-t pt-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
              <div>
                <p className="text-xl font-bold">GitHub</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Profile
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  Active
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Contributions
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
