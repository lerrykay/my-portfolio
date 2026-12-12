
const frontend = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Bootstrap",
  "shadcn/ui",
];

const backend = [
  "Node.js",
  "Express.js",
  "GraphQL",
];

const database = [
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
];

const tools = [
  "Git",
  "GitHub",
  "Vercel",
  "Framer Motion",
];

const engineering = [
  "Embedded Systems",
  "ESP32-S3",
  "RFID",
];

function SkillCategory({
  title,
  skills,
}: {
  title: string;
  skills: string[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold tracking-wide text-foreground">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-border/70 bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section
      id="tech-stack"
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
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            Tech Stack
          </h2>

          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Technologies and tools I use to build modern web applications
            and explore engineering-focused projects.
          </p>
        </div>

        {/* Technology Categories */}
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          <SkillCategory
            title="Frontend"
            skills={frontend}
          />

          <SkillCategory
            title="Backend"
            skills={backend}
          />

          <SkillCategory
            title="Database"
            skills={database}
          />

          <SkillCategory
            title="Libraries & Tools"
            skills={tools}
          />

          <SkillCategory
            title="Engineering & Embedded"
            skills={engineering}
          />
        </div>
      </div>
    </section>
  );
}
