
export default function Education() {
  return (
    <section
      id="education"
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
          Education & Training
        </h2>

        <p className="mt-2 text-muted-foreground">
          Building the foundation.
        </p>

        {/* Timeline */}
        <div className="relative mt-6 ml-1 border-l border-border pl-7">

          {/* B.Eng */}
          <div className="relative pb-6">
            <span className="absolute -left-8.25 top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />

            <h3 className="text-lg font-semibold">
              B.Eng. Mechatronics Engineering
            </h3>

            <p className="mt-1 text-sm font-medium text-muted-foreground">
              Federal University, Oye-Ekiti
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              2019 — 2024
            </p>
          </div>

          {/* Software Development */}
          <div className="relative">
            <span className="absolute -left-8.25 top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />

            <h3 className="text-lg font-semibold">
              Software Development
            </h3>

            <p className="mt-1 text-sm font-medium text-muted-foreground">
              SQI College of ICT
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              May 2025 — August 2026
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
