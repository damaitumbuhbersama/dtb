"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "../lib/site";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [selected, setSelected] = useState<(typeof PROJECTS)[number] | null>(null);

  return (
    <section id="projects" className="bg-neutral-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              Our Portfolio
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
              Projects we&apos;re proud of
            </h2>
            <p className="mt-4 leading-relaxed text-ink/60">
              A selection of the homes, buildings, and infrastructure we&apos;ve
              delivered for our clients.
            </p>
          </div>
          <a
            href="#contact"
            className="hidden shrink-0 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40 sm:inline-flex"
          >
            Discuss your project →
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {PROJECTS.map((project) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setSelected(project)}
              className="group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-2xl p-6 text-white shadow-sm transition-transform hover:-translate-y-1 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10"
              />
              <div className="relative">
                <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
                  {project.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold uppercase leading-tight">
                  {project.title}
                </h3>
                <span className="mt-2 inline-block text-sm text-white/0 transition-colors group-hover:text-white/90">
                  View details →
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
