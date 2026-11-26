"use client";

import { useLanguage } from "../lib/i18n/LanguageProvider";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            {t.services.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-4 leading-relaxed text-ink/60">{t.services.description}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-ink/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
            >
              <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-ink">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
