import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/realisations")({
  head: () => ({
    meta: [
      { title: "Nos réalisations — SANITAIRES SAAD" },
      {
        name: "description",
        content:
          "Bouskoura Golf City, Tanger Water Front 02, Tanger Water Front, Appart-Hôtel GRP Bahia, Alcudia Smir, Résidence Bab Sebta : les réalisations de SANITAIRES SAAD.",
      },
      { property: "og:title", content: "Nos réalisations — SANITAIRES SAAD" },
      {
        property: "og:description",
        content:
          "Une sélection de programmes résidentiels, hôteliers et en front de mer réalisés à Casablanca et à Tanger.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const t = useContent();

  return (
    <>
      <PageHero
        eyebrow={t.projectsPage.hero.eyebrow}
        title={t.projectsPage.hero.title}
        lead={t.projectsPage.hero.lead}
        marker="06"
      />

      <section className="shell py-14 lg:py-20">
        <ProjectGrid />
        <Reveal className="mt-10">
          <p className="border-s-2 border-gold/60 ps-4 text-[12.5px] leading-relaxed text-steel">
            {t.projectsPage.note}
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}