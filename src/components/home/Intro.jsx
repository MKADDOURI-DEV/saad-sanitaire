import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { images } from "@/content/images";
import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export function Intro() {
  const t = useContent();
  const { intro } = t.home;

  return (
    <section className="shell py-16 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden bg-navy/5">
              <Image
                src={images.about}
                alt={intro.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel/60">
                {t.company.name}
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel/40">
                2006 — {t.company.activity}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
          <div className="mt-6 space-y-4">
            {intro.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[14px] leading-relaxed text-steel">
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="mt-8 divide-y divide-border border-y border-border">
            {intro.points.map((point, index) => (
              <li key={point} className="flex items-center gap-4 py-3.5">
                <span className="font-mono text-[10px] text-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[13px] font-medium text-navy/80">{point}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/a-propos"
            className="group mt-8 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:text-gold-deep"
          >
            {intro.link}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}