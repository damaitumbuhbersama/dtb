"use client";

import { Logo } from "./Logo";
import { NAV_LINKS, SITE } from "../lib/site";
import { useLanguage } from "../lib/i18n/LanguageProvider";

const YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useLanguage();
  const tagline = t.footer.tagline.replace("{name}", SITE.name);

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="[&_span]:text-white">
              <Logo light />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">{tagline}</p>
            <p className="mt-5 font-display text-base font-semibold italic tracking-tight text-brand">
              {SITE.hashtag}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              {t.footer.navigate}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-brand"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a href={`tel:${SITE.phoneHref}`} className="transition-colors hover:text-brand">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-brand">
                  {SITE.email}
                </a>
              </li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {SITE.name}. {t.footer.rights}
          </p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
