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
      <img
        src="/logo-emblem.png"
        alt=""
        width={44}
        height={44}
        className={cn("h-11 w-11 shrink-0 object-contain", tone === "light" && "rounded-full bg-white p-0.5")}
      />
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