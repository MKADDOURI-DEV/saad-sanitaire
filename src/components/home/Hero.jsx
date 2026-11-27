import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { images } from "@/content/images";
import { useContent } from "@/lib/i18n";

export function Hero() {
  const t = useContent();
  const { hero } = t.home;

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">
      <div className="shell grid items-center gap-12 py-12 lg:grid-cols-[1.06fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span className="eyebrow">{hero.eyebrow}</span>
            <span className="font-mono text-[9.5px] tracking-[0.14em] text-steel/50">
              {hero.marker}
            </span>
          </div>

          <h1 className="mt-7 max-w-[19ch] font-heading text-[2.05rem] font-semibold leading-[1.06] tracking-tight text-navy sm:text-[2.9rem] lg:text-[3.4rem]">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-[14.5px] leading-relaxed text-steel">{hero.lead}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/devis"
              className="group inline-flex h-12 items-center justify-center gap-2 bg-gold px-7 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 hover:bg-gold-light"
            >
              {hero.primary}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex h-12 items-center justify-center border border-navy/25 px-7 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white"
            >
              {hero.secondary}
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-border pt-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy/70">
              {t.ui.since}
            </span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy/45">
              {t.company.activity}
            </span>
          </div>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -bottom-4 -end-4 top-4 start-4 border border-gold/40"
          />
          <div className="relative overflow-hidden bg-navy">
            <Image
              src={images.hero}
              alt={hero.imageAlt}
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]"
            />
          </div>
          <div className="absolute bottom-0 start-0 hidden border-t border-e border-gold/40 bg-navy/85 px-5 py-3 backdrop-blur-sm sm:block">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-gold-light">
              {t.company.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}