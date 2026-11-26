"use client";

import { useLanguage } from "../lib/i18n/LanguageProvider";

export function Benefits() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 [background-image:repeating-linear-gradient(45deg,transparent,transparent_20px,#e7121a_20px,#e7121a_40px)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            {t.benefits.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
            {t.benefits.title}
          </h2>
          <p className="mt-4 leading-relaxed text-white/60">{t.benefits.description}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.benefits.items.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-brand/40"
            >
              <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
