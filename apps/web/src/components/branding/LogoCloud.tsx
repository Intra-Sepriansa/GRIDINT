import { cn } from "@/lib/utils";

const logos = [
  { name: "Atlas", glyph: "M3 12h18M12 3v18" },
  { name: "Orbit", glyph: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18Z" },
  { name: "Signal", glyph: "M4 16h4l2-6 3 8 2-5 3 7h4" },
  { name: "Lumen", glyph: "M12 2l4 8h8l-6 6 2 8-8-4-8 4 2-8-6-6h8z" },
  { name: "Vector", glyph: "M4 6h16v12H4z" },
  { name: "Prism", glyph: "M12 3l8 6-8 12-8-12z" },
  { name: "Nova", glyph: "M5 19l7-14 7 14" },
  { name: "Arcade", glyph: "M6 6h12v12H6z" },
];

export function LogoCloud() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {logos.map((logo, index) => (
        <div
          key={logo.name}
          className={cn(
            "flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60 shadow-soft",
            index % 2 === 0 ? "animate-float" : "animate-float",
            index % 2 === 0 ? "[animation-delay:0.2s]" : "[animation-delay:1.1s]"
          )}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-ink/60 stroke-[1.5]">
            <path d={logo.glyph} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {logo.name}
        </div>
      ))}
    </div>
  );
}
