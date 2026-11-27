import { useContent } from "@/lib/i18n";

export function Sectors() {
  const t = useContent();

  return (
    <div className="border-y border-border bg-surface">
      <div className="shell py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="eyebrow">{t.home.sectors.eyebrow}</span>
          </div>
          <p className="font-heading text-sm font-medium text-navy/80">{t.home.sectors.title}</p>
          <ul className="flex flex-wrap items-center gap-2">
            {t.home.sectors.items.map((sector) => (
              <li
                key={sector}
                className="border border-navy/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase text-navy/65"
                style={{ letterSpacing: "0.14em" }}
              >
                {sector}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 border-t border-border pt-4 text-[12px] text-steel/80">
          {t.home.sectors.note}
        </p>
      </div>
    </div>
  );
}