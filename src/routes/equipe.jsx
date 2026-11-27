import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { StatCounter } from "@/components/site/StatCounter";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/equipe")({
  head: () => ({
    meta: [
      { title: "Notre équipe — SANITAIRES SAAD" },
      {
        name: "description",
        content:
          "+60 ouvriers spécialisés, +10 chefs d'équipe, +5 chefs de chantier, +2 conducteurs de travaux, 1 technicien en génie civil et un bureau d'études : les ressources de SANITAIRES SAAD.",
      },
      { property: "og:title", content: "Notre équipe — SANITAIRES SAAD" },
      {
        property: "og:description",
        content: "Les ressources humaines et techniques de SANITAIRES SAAD.",
      },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  const t = useContent();
  const { teamPage } = t;

  return (
    <>
      <PageHero
        eyebrow={teamPage.hero.eyebrow}
        title={teamPage.hero.title}
        lead={teamPage.hero.lead}
        marker="79+"
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {teamPage.roles.map((role, index) => (
            <Reveal key={role.label} delay={index * 0.04} className="h-full">
              <article className="flex h-full flex-col bg-card p-7">
                <StatCounter value={role.value} prefix={role.prefix} label={role.label} />
                <p className="mt-5 border-t border-border pt-4 text-[12.5px] leading-relaxed text-steel">
                  {role.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-navy/40 bg-navy">
        <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="shell relative grid gap-8 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow={teamPage.hero.eyebrow}
              title={teamPage.note.title}
              tone="light"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="border-s-2 border-gold/60 ps-5 text-[13.5px] leading-relaxed text-white/65">
              {teamPage.note.text}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}