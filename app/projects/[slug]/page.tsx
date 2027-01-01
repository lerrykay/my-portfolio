import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export const instant = false;

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-white px-6 pb-24 pt-32 text-gray-900 dark:bg-zinc-950 dark:text-white">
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

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Back Button */}
          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          {/* Project Header */}
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Featured Project
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              {project.description}
            </p>
          </div>

          {/* Project Screenshots */}
          <section className="mt-10">
            <h2 className="mb-5 text-xl font-bold">Project Screenshots</h2>

            {project.screenshots.length > 0 ? (
              <div className="grid max-w-4xl grid-cols-2 gap-5">
                {project.screenshots.slice(0, 2).map((screenshot, index) => (
                  <div
                    key={index}
                    className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950"
                  >
                    <Image
                      src={screenshot}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      loading="eager"
                      className="object-contain"
                      sizes="(max-width: 640px) 50vw, 380px"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid max-w-3xl grid-cols-2 gap-4">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="flex aspect-video items-center justify-center rounded-xl border border-dashed bg-muted/40 text-sm text-muted-foreground"
                  >
                    Screenshot {item} will appear here
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Project Information */}
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            {/* Main Details */}
            <div className="space-y-10">
              {/* Overview */}
              {project.overview && (
                <section>
                  <h2 className="text-xl font-bold">Project Overview</h2>

                  <p className="mt-4 leading-8 text-muted-foreground">
                    {project.overview}
                  </p>
                </section>
              )}

              {/* Personal Contribution */}
              {"contribution" in project && project.contribution && (
                <section>
                  <h2 className="text-xl font-bold">My Contribution</h2>

                  <p className="mt-4 leading-8 text-muted-foreground">
                    {project.contribution}
                  </p>
                </section>
              )}

              {/* Problem */}
              {project.problem && (
                <section>
                  <h2 className="text-xl font-bold">Problem</h2>

                  <p className="mt-4 leading-8 text-muted-foreground">
                    {project.problem}
                  </p>
                </section>
              )}

              {/* Features */}
              {project.features.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold">Key Features</h2>

                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Challenges */}
              {project.challenges.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold">Challenges & Solutions</h2>

                  <ul className="mt-4 space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li
                        key={index}
                        className="leading-7 text-muted-foreground"
                      >
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Lessons */}
              {project.lessons.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold">What I Learned</h2>

                  <ul className="mt-4 space-y-3">
                    {project.lessons.map((lesson, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Future Improvements */}
              {project.futureImprovements.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold">Future Improvements</h2>

                  <ul className="mt-4 space-y-3">
                    {project.futureImprovements.map((improvement, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="h-fit space-y-8 rounded-2xl border bg-gray-50 p-6 dark:bg-zinc-900">
              {/* Technologies */}
              <section>
                <h2 className="text-lg font-bold">Technologies Used</h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border bg-white px-3 py-2 text-xs font-medium dark:bg-zinc-950"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </section>

              {/* Project Links */}
              {(project.liveUrl || project.githubUrl) && (
                <section>
                  <h2 className="text-lg font-bold">Project Links</h2>

                  <div className="mt-4 flex flex-col gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                      >
                        Live Demo
                        <ExternalLink size={15} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                      >
                        GitHub Repository
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </section>
              )}
            </aside>
          </div>

          {/* Bottom Navigation */}
          <div className="mt-16 border-t pt-8">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <ArrowLeft size={16} />
              Explore More Projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
