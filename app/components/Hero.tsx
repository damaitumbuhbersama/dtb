"use client";

import { SITE } from "../lib/site";
import { useLanguage } from "../lib/i18n/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();
  const description = t.hero.description
    .replace("{name}", SITE.name)
    .replace("{tagline}", SITE.tagline);

  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* diagonal dark accent */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-1/3 bg-ink [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)] lg:block"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-1/3 opacity-20 [background-image:repeating-linear-gradient(45deg,transparent,transparent_16px,#e7121a_16px,#e7121a_32px)] [clip-path:polygon(35%_0,100%_0,100%_100%,0_100%)] lg:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-2 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
            {t.hero.badge}
          </span>

          <h1 className="mt-5 font-display font-bold uppercase leading-[0.95] tracking-tight">
            <span className="block text-5xl text-ink sm:text-6xl lg:text-7xl">
              {t.hero.titleLine1}
            </span>
            <span className="block -skew-x-6 text-5xl text-brand sm:text-6xl lg:text-7xl">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/60 sm:text-lg">
            {description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>

        </div>

        {/* visual card */}
        <div className="relative lg:pl-6">
          <div className="relative overflow-hidden rounded-3xl bg-ink p-8 shadow-2xl">
            <div
              aria-hidden
              className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(45deg,transparent,transparent_18px,#e7121a_18px,#e7121a_36px)]"
            />
            <div className="relative">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
                {t.hero.since}
              </span>
              <p className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-white">
                {t.hero.statement}<br />
                <span className="text-brand">{t.hero.statementHighlight}</span>
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-5">
                <div>
                  <dt className="font-display text-3xl font-bold text-white">13</dt>
                  <dd className="mt-1 text-xs text-white/60">{t.stats.projectsCompleted}</dd>
                </div>
                <div>
                  <dt className="font-display text-3xl font-bold text-white">29</dt>
                  <dd className="mt-1 text-xs text-white/60">{t.stats.yearsExperience}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
