import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "start",
  className,
  marker,
}) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <span className={cn("eyebrow", light && "text-gold-light")}>{eyebrow}</span>
        {marker && (
          <span
            className={cn(
              "font-mono text-[9.5px] tracking-[0.12em]",
              light ? "text-white/35" : "text-steel/50",
            )}
          >
            {marker}
          </span>
        )}
      </div>
      <h2
        className={cn(
          "mt-5 font-heading text-[1.6rem] font-semibold leading-[1.15] tracking-tight sm:text-[2.1rem] lg:text-[2.4rem]",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-5 text-[14.5px] leading-relaxed",
            light ? "text-white/60" : "text-steel",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}