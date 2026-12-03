"use client";

import {
  Cpu,
  Database,
  Monitor,
  Radio,
  Server,
  Wrench,
} from "lucide-react";

import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

const frontend = [
  {
    name: "HTML5",
    icon: SiHtml5,
    color: "text-orange-500",
  },
  {
    name: "CSS3",
    icon: SiCss,
    color: "text-blue-500",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "text-yellow-400",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "text-blue-600",
  },
  {
    name: "React",
    icon: SiReact,
    color: "text-cyan-500",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "text-foreground",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-cyan-400",
  },
  {
    name: "Bootstrap",
    icon: SiBootstrap,
    color: "text-purple-500",
  },
  {
    name: "shadcn/ui",
    icon: Wrench,
    color: "text-foreground",
  },
];

const backend = [
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "text-green-500",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    color: "text-foreground",
  },
  {
    name: "GraphQL",
    icon: SiGraphql,
    color: "text-pink-500",
  },
];

const database = [
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-green-500",
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    color: "text-yellow-500",
  },
];

const tools = [
  {
    name: "Git",
    icon: SiGit,
    color: "text-orange-500",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "text-foreground",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "text-foreground",
  },
  {
    name: "Framer Motion",
    icon: SiFramer,
    color: "text-foreground",
  },
];

const engineering = [
  {
    name: "Embedded Systems",
    icon: Cpu,
    color: "text-emerald-500",
  },
  {
    name: "ESP32-S3",
    icon: Cpu,
    color: "text-emerald-500",
  },
  {
    name: "RFID",
    icon: Radio,
    color: "text-emerald-500",
  },
];

function SkillItem({
  name,
  icon: Icon,
  color,
}: {
  name: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-md">
      <Icon size={21} className={color} />

      <span className="text-sm font-medium text-foreground">
        {name}
      </span>
    </div>
  );
}

function SkillCategory({
  title,
  icon: Icon,
  skills,
}: {
  title: string;
  icon: React.ElementType;
  skills: {
    name: string;
    icon: React.ElementType;
    color: string;
  }[];
}) {
  return (
    <div>
      {/* Category Heading */}
      <div className="mb-5 flex items-center gap-3">
        <Icon
          size={21}
          className="text-emerald-600 dark:text-emerald-400"
        />

        <h3 className="text-lg font-semibold">
          {title}
        </h3>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <SkillItem
            key={skill.name}
            name={skill.name}
            icon={skill.icon}
            color={skill.color}
          />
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
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            Tech Stack
          </h2>

          <p className="mt-2 max-w-2xl text-muted-foreground">
            Technologies and tools I use to build modern web applications
            and explore engineering-focused projects.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">

          {/* Frontend */}
          <SkillCategory
            title="Frontend"
            icon={Monitor}
            skills={frontend}
          />

          {/* Backend */}
          <SkillCategory
            title="Backend"
            icon={Server}
            skills={backend}
          />

          {/* Database */}
          <SkillCategory
            title="Database"
            icon={Database}
            skills={database}
          />

          {/* Libraries & Tools */}
          <SkillCategory
            title="Libraries & Tools"
            icon={Wrench}
            skills={tools}
          />

          {/* Engineering & Embedded */}
          <SkillCategory
            title="Engineering & Embedded"
            icon={Cpu}
            skills={engineering}
          />

        </div>
      </div>
    </section>
  );
}