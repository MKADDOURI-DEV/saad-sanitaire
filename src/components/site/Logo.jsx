import { Link } from "@tanstack/react-router";
import { useContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }) {
  const t = useContent();
  return (
    <Link
      to="/"
      aria-label={`${t.company.name} — ${t.nav.home}`}
      className={cn("group flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "relative flex h-11 w-11 shrink-0 items-center justify-center border",
          tone === "light" ? "border-gold/50" : "border-navy/20",
        )}
      >
        <span className="absolute inset-1 border border-gold/30" aria-hidden="true" />
        <span
          className={cn(
            "font-heading text-[13px] font-bold",
            tone === "light" ? "text-gold-light" : "text-navy",
          )}
        >
          SS
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[12px] font-bold uppercase sm:text-[13.5px]",
            tone === "light" ? "text-white" : "text-navy",
          )}
          style={{ letterSpacing: "0.16em" }}
        >
          {t.company.name}
        </span>
        <span
          className={cn(
            "mt-1.5 text-[7.5px] uppercase sm:text-[8.5px]",
            tone === "light" ? "text-white/55" : "text-steel/70",
          )}
          style={{ letterSpacing: "0.24em" }}
        >
          {t.company.activity}
        </span>
      </span>
    </Link>
  );
}