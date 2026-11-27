import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export function CtaBand() {
  const t = useContent();

  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="blueprint-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="shell relative py-16 lg:py-20">
        <Reveal className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="eyebrow text-gold-light">{t.home.cta.eyebrow}</span>
            </div>
            <h2 className="mt-5 font-heading text-[1.7rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-[2.2rem]">
              {t.home.cta.title}
            </h2>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-white/60">
              {t.home.cta.text}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link
              to="/devis"
              className="group inline-flex h-12 items-center justify-center gap-2 bg-gold px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 hover:bg-gold-light"
            >
              {t.home.cta.button}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={t.company.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 border border-white/25 px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-gold hover:text-gold-light"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              {t.company.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}