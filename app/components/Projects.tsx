"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, PROJECT_TYPES } from "../lib/site";
import { ProjectModal } from "./ProjectModal";
import { useLanguage } from "../lib/i18n/LanguageProvider";

export function Projects() {
  const [selected, setSelected] = useState<(typeof PROJECTS)[number] | null>(null);
  const [activeType, setActiveType] = useState<"all" | (typeof PROJECT_TYPES)[number]>("all");
  const { t } = useLanguage();

  const visibleProjects =
    activeType === "all" ? PROJECTS : PROJECTS.filter((p) => p.type === activeType);

  return (
    <section id="projects" className="bg-neutral-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              {t.projects.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mt-4 leading-relaxed text-ink/60">{t.projects.description}</p>
          </div>
          <a
            href="#contact"
            className="hidden shrink-0 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 sm:inline-flex"
          >
            {t.projects.discussCta}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveType("all")}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              activeType === "all"
                ? "bg-brand text-white"
                : "bg-white text-ink/70 hover:text-ink"
            }`}
          >
            {t.projects.all}
          </button>
          {PROJECT_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setActiveType(type)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeType === type
                  ? "bg-brand text-white"
                  : "bg-white text-ink/70 hover:text-ink"
              }`}
            >
              {t.projectTypes[type]}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setSelected(project)}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl text-left text-white shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />
              <div className="relative p-6">
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
                  {t.projectTypes[project.type]}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold uppercase leading-tight">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-white/70">
                  {project.location} · {project.year}
                </p>
                <span className="mt-3 flex -translate-y-1 items-center gap-1.5 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {t.projects.viewDetails}
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M3 8h10m0 0-4-4m4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}
