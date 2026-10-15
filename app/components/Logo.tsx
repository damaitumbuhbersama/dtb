import Image from "next/image";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <Image
        src="/logo.svg"
        alt="Damai Tumbuh Bersama logo"
        width={88}
        height={40}
        unoptimized
        className="h-8 w-auto sm:h-9"
      />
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
