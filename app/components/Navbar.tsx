"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NAV_LINKS, SITE } from "../lib/site";
import { useLanguage } from "../lib/i18n/LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const languageSwitcher = (
    <div className="flex items-center gap-1 rounded-full border border-ink/15 p-1 text-xs font-semibold">
      {(["en", "id"] as const).map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => setLocale(loc)}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            locale === loc ? "bg-brand text-white" : "text-ink/60 hover:text-ink"
          }`}
        >
          {loc}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`transition-shadow ${
          scrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-white"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Logo />

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-semibold text-ink/70 transition-colors hover:text-brand"
                >
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 md:flex">
            {languageSwitcher}
            <a
              href="#contact"
              className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              {t.nav.contactUs}
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
          >
            <div className="flex w-6 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full bg-current transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-[61px] z-40 bg-white transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3.5 text-lg font-semibold text-ink transition-colors hover:bg-ink/5 hover:text-brand"
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-5">
          <div className="flex justify-center">{languageSwitcher}</div>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center rounded-full bg-brand px-5 py-3.5 text-base font-semibold text-white"
          >
            {t.nav.contactUs}
          </a>
          <a
            href={`tel:${SITE.phoneHref}`}
            className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-ink/60"
          >
            📞 {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
