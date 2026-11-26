"use client";

import { SITE } from "../lib/site";
import { useLanguage } from "../lib/i18n/LanguageProvider";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="absolute inset-0 opacity-15 [background-image:repeating-linear-gradient(45deg,transparent,transparent_18px,#000_18px,#000_36px)]"
          />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/80">
                {t.contact.description}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${SITE.phoneHref}`}
                className="flex items-center gap-3 text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 text-lg">
                  📞
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/60">
                    {t.contact.callUs}
                  </span>
                  <span className="font-semibold">{SITE.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-white"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 text-lg">
                  ✉️
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-white/60">
                    {t.contact.emailUs}
                  </span>
                  <span className="block break-all font-semibold">
                    {SITE.email}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
