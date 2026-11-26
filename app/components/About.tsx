"use client";

import Image from "next/image";
import { SITE } from "../lib/site";
import { useLanguage } from "../lib/i18n/LanguageProvider";

export function About() {
  const { t } = useLanguage();
  const paragraph1 = t.about.paragraph1.replace("{name}", SITE.name);

  return (
    <section id="about" className="bg-neutral-50 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* visual */}
        <div className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
              <Image
                src="/about-img-2.jpeg"
                alt={t.about.imageAlt1}
                fill
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
              <p className="relative mt-3 font-display text-lg font-bold uppercase leading-tight">
                {t.about.imageAlt1}
              </p>
            </div>
            <div className="relative mt-8 flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-5 text-white">
              <Image
                src="/about-img-1.jpeg"
                alt={t.about.imageAlt2}
                fill
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
              <p className="relative mt-3 font-display text-lg font-bold uppercase leading-tight">
                {t.about.imageAlt2}
              </p>
            </div>
          </div>
        </div>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            {t.about.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-5 leading-relaxed text-ink/60">{paragraph1}</p>
          <p className="mt-4 leading-relaxed text-ink/60">{t.about.paragraph2}</p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {t.about.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs text-brand">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
