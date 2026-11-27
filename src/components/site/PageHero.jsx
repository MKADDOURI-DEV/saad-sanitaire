import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useContent } from "@/lib/i18n";

export function PageHero({ eyebrow, title, lead, marker }) {
  const t = useContent();

  return (
    <section className="relative overflow-hidden border-b border-navy/40 bg-navy">
      <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="shell relative py-12 lg:py-20">
        <nav aria-label={t.nav.home} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/40">
          <Link to="/" className="transition-colors hover:text-gold-light">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-white/70">{eyebrow}</span>
        </nav>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="eyebrow text-gold-light">{eyebrow}</span>
          {marker && (
            <span className="font-mono text-[9.5px] tracking-[0.14em] text-white/30">{marker}</span>
          )}
        </div>

        <h1 className="mt-5 max-w-4xl font-heading text-[1.85rem] font-semibold leading-[1.1] tracking-tight text-white sm:text-[2.5rem] lg:text-[3rem]">
          {title}
        </h1>

        {lead && (
          <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-white/60">{lead}</p>
        )}
      </div>
    </section>
  );
}