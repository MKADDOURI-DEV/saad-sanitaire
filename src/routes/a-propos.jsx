import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { images } from "@/content/images";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — SANITAIRES SAAD, installations techniques depuis 2006" },
      {
        name: "description",
        content:
          "Créée en 2006 à Casablanca, SANITAIRES SAAD est spécialisée dans les installations techniques du bâtiment : histoire, engagements, normes et sécurité, équipes.",
      },
      { property: "og:title", content: "À propos — SANITAIRES SAAD" },
      {
        property: "og:description",
        content:
          "Une entreprise marocaine dédiée aux réseaux techniques du bâtiment depuis 2006.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const t = useContent();
  const { about } = t;

  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        lead={about.hero.lead}
        marker="2006"
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden bg-navy/5">
              <Image
                src={images.team}
                alt={about.story.imageAlt}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <p className="mt-4 border-t border-border pt-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-steel/50">
              {t.company.legal} — {t.company.activity}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow={about.story.eyebrow} title={about.story.title} />
            <div className="mt-6 space-y-4">
              {about.story.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[14px] leading-relaxed text-steel">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="shell py-16 lg:py-20">
          <Reveal>
            <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
          </Reveal>
          <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {about.values.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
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
      </section>

      <section className="relative overflow-hidden bg-navy">
        <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="shell relative grid gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={about.standards.eyebrow}
              title={about.standards.title}
              tone="light"
            />
            <p className="mt-5 text-[13.5px] leading-relaxed text-white/60">{about.standards.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {about.standards.points.map((point) => (
                <li key={point} className="flex items-center gap-4 py-4">
                  <span className="h-1 w-1 shrink-0 bg-gold" aria-hidden="true" />
                  <span className="text-[13px] text-white/75">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 border border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-heading text-[15px] font-semibold text-white">
                  {about.team.title}
                </h3>
                <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-white/55">
                  {about.team.body}
                </p>
              </div>
              <Link
                to="/equipe"
                className="group inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light transition-colors hover:text-white"
              >
                {about.team.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}