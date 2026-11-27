import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Audience() {
  const t = useContent();
  const { audience } = t.home;

  return (
    <section className="border-y border-border bg-surface">
      <div className="shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow={audience.eyebrow} title={audience.title} lead={audience.lead} />
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:text-gold-deep"
            >
              {t.ui.contact}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-px bg-border sm:grid-cols-3">
            {audience.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col bg-card p-6">
                  <span className="font-mono text-[10px] text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-heading text-[15px] font-semibold leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-steel">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}