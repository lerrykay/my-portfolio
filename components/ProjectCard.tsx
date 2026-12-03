import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";

type Project = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  category: string[];
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

const categoryStyles = [
  {
    badge:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    number: "text-emerald-500/[0.18]",
  },
  {
    badge:
      "border-blue-500/30 bg-blue-500/10 text-blue-400",
    number: "text-blue-500/[0.18]",
  },
  {
    badge:
      "border-purple-500/30 bg-purple-500/10 text-purple-400",
    number: "text-purple-500/[0.18]",
  },
  {
    badge:
      "border-amber-500/30 bg-amber-500/10 text-amber-400",
    number: "text-amber-500/[0.18]",
  },
];

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const projectNumber = String(index + 1).padStart(2, "0");

  const style =
    categoryStyles[index % categoryStyles.length];

  const category = project.category[0] ?? "Project";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative min-h-76.25 overflow-hidden rounded-2xl border border-white/8 bg-zinc-950 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-xl"
    >
      {/* Large Project Number */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-7 top-5 text-[88px] font-bold leading-none tracking-[-0.08em] ${style.number}`}
      >
        {projectNumber}
      </span>

      {/* Top Right Icons */}
      <div className="absolute right-7 top-8 z-10 flex items-center gap-2 text-white/30">
        {project.githubUrl && (
          <SiGithub
            size={19}
            className="transition-colors duration-300 group-hover:text-white/60"
          />
        )}

        <ArrowUpRight
          size={20}
          className="transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70"
        />
      </div>

      {/* Card Content */}
      <div className="relative z-10 flex min-h-59.75 flex-col">
        {/* Category */}
        <div>
          <span
            className={`inline-flex rounded-lg border px-3 py-1.5 text-xs font-medium ${style.badge}`}
          >
            {category}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-9 max-w-[75%] text-2xl font-bold tracking-tight text-white">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-4 max-w-[92%] text-sm leading-7 text-white/55">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/8 bg-white/3 px-3 py-1.5 text-xs font-medium text-white/55"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}