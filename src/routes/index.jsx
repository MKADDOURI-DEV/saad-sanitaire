import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Stats } from "@/components/home/Stats";
import { Audience } from "@/components/home/Audience";
import { Sectors } from "@/components/site/Sectors";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { ReferencesStrip } from "@/components/site/ReferencesStrip";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "SANITAIRES SAAD — Installations techniques du bâtiment à Casablanca",
      },
      {
        name: "description",
        content:
          "SANITAIRES SAAD, entreprise marocaine d'installations techniques du bâtiment depuis 2006 : plomberie sanitaire, climatisation, piscine, désenfumage, ventilation et chauffage à Casablanca et partout au Maroc.",
      },
      {
        name: "keywords",
        content:
          "installations techniques Casablanca, plomberie sanitaire Maroc, climatisation Casablanca, installation piscine Maroc, désenfumage Maroc, ventilation et chauffage Maroc",
      },
      { property: "og:title", content: "SANITAIRES SAAD — Installations techniques du bâtiment" },
      {
        property: "og:description",
        content:
          "Votre partenaire de confiance en installations techniques depuis 2006 : plomberie, climatisation, piscine, désenfumage, ventilation et chauffage.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_MA" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const t = useContent();

  return (
    <>
      <Hero />
      <Sectors />
      <Intro />

      <section className="shell py-16 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={t.home.services.eyebrow}
              title={t.home.services.title}
              lead={t.home.services.lead}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 border-b border-navy/20 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold hover:text-gold-deep"
            >
              {t.ui.seeAll}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <ServicesGrid />
        </div>
      </section>

      <Stats />

      <section className="shell py-16 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={t.home.projects.eyebrow}
              title={t.home.projects.title}
              lead={t.home.projects.lead}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/realisations"
              className="group inline-flex items-center gap-2 border-b border-navy/20 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold hover:text-gold-deep"
            >
              {t.ui.seeAll}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <ProjectGrid />
        </div>
      </section>

      <Audience />

      <section className="shell py-16 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow={t.home.references.eyebrow}
            title={t.home.references.title}
            lead={t.home.references.note}
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <ReferencesStrip />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}