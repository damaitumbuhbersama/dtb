export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 64 44"
        className="h-8 w-auto sm:h-9"
        role="img"
        aria-label="Damai Tumbuh Bersama logo"
        fill="none"
      >
        <path d="M32 2 60 26H48L32 12 16 26H4L32 2Z" fill="var(--brand-red-dark)" />
        <path d="M32 14 54 34v8L32 24 10 42v-8L32 14Z" fill="var(--brand-red)" />
        <rect x="26" y="30" width="12" height="12" fill="var(--brand-red)" />
        <rect x="31" y="30" width="2" height="12" fill="#fff" />
        <rect x="26" y="35" width="12" height="2" fill="#fff" />
      </svg>
      <span
        className={`font-display text-[11px] font-bold uppercase leading-none tracking-[0.12em] sm:text-xs ${
          light ? "text-white" : "text-ink"
        }`}
      >
        Damai Tumbuh
        <br />
        Bersama
      </span>
    </a>
  );
}
