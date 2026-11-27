import { Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, Fan, Flame, Snowflake, Waves, Wind } from "lucide-react";
import { Image } from "@/components/ui/image";
import { serviceImages } from "@/content/images";
import { useContent } from "@/lib/i18n";

const icons = {
  plomberie: Droplets,
  climatisation: Snowflake,
  piscine: Waves,
  desenfumage: Fan,
  ventilation: Wind,
  chauffage: Flame,
};

export function ServiceCard({ service, index }) {
  const t = useContent();
  const Icon = icons[service.id] || Droplets;

  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors duration-300 hover:border-gold/60">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy/5">
        <Image
          src={serviceImages[service.id]}
          alt={service.imageAlt}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent"
        />
        <span className="absolute bottom-4 start-4 flex h-10 w-10 items-center justify-center border border-gold/40 bg-navy/60 text-gold backdrop-blur-sm">
          <Icon className="h-4 w-4" strokeWidth={1.5} />
        </span>
        <span className="absolute top-4 end-4 font-mono text-[10px] text-white/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-[17px] font-semibold text-navy">{service.title}</h3>
        <p className="mt-3 text-[13px] leading-relaxed text-steel">{service.description}</p>
        <ul className="mt-5 space-y-2">
          {service.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[12.5px] text-navy/70">
              <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <Link
          to="/devis"
          className="mt-auto inline-flex items-center gap-2 pt-6 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 group-hover:text-gold-deep"
        >
          {t.ui.quote}
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}