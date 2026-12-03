"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Software Development",
    description:
      "Building scalable, high-performance applications with modern technologies.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Engineering Background",
    description:
      "A Mechatronics Engineering background with an interest in practical systems, automation, and technology.",
    technologies: ["Mechatronics", "Automation", "Systems"],
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Embedded Systems",
    description:
      "Passionate about exploring the connection between software and hardware and developing practical embedded solutions.",
    technologies: ["Embedded Systems", "Hardware", "Software"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Building & Learning",
    description:
      "I learn by building projects, solving problems, and continuously expanding my technical skills.",
    technologies: ["Problem Solving", "Projects", "Continuous Learning"],
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function About() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[current];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-6 py-24 text-gray-900 sm:py-32 dark:bg-zinc-950 dark:text-white"
    >
      {/* Background Design */}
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
            About Me
          </h2>
        </motion.div>
        {/* Main Content */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl lg:mt-20"
          >
            <p className="text-lg leading-8 text-muted-foreground">
              I&apos;m a Mechatronics Engineer and Software Developer interested
              in building practical technology that connects software with the
              physical world.
            </p>

            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              My software development journey has led me into modern web
              technologies, while my engineering background continues to shape
              my interest in Embedded Systems, automation, and intelligent
              machines.
            </p>

            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              I enjoy learning by building, solving problems, and turning ideas
              into useful applications.
            </p>
          </motion.div>

          {/* Carousel */}
          <div className="relative w-full max-w-lg">
            <div className="relative min-h-95 overflow-hidden rounded-2xl border">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.title}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.5 }}
                  className="relative flex min-h-95 flex-col justify-between overflow-hidden p-8"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${slide.image})`,
                    }}
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/60" />

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-emerald-400">
                      {slide.title}
                    </h3>

                    <p className="mt-5 max-w-md leading-7 text-white/80">
                      {slide.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="relative z-10 flex flex-wrap gap-2">
                    {slide.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Controls */}
                  <div className="absolute bottom-6 right-6 z-20 flex gap-2">
                    <button
                      onClick={previousSlide}
                      className="rounded-full border border-white/30 bg-black/30 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <button
                      onClick={nextSlide}
                      className="rounded-full border border-white/30 bg-black/30 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Indicators */}
            <div className="mt-5 flex justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    index === current
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
