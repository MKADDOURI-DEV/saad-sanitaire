import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { ReferencesStrip } from "@/components/site/ReferencesStrip";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/references")({
  head: () => ({
    meta: [
      { title: "Nos références — SANITAIRES SAAD" },
      {
        name: "description",
        content:
          "SEG, TGEM, Groupe Fadesa Maroc, Alliances Darna, Espaces Saada : les partenaires et clients de SANITAIRES SAAD.",
      },
      { property: "og:title", content: "Nos références — SANITAIRES SAAD" },
      {
        property: "og:description",
        content: "Promoteurs, entreprises générales et opérateurs hôteliers nous font confiance.",
      },
    ],
  }),
  component: ReferencesPage,
});

function ReferencesPage() {
  const t = useContent();
  const { referencesPage } = t;

  return (
    <>
      <PageHero
        eyebrow={referencesPage.hero.eyebrow}
        title={referencesPage.hero.title}
        lead={referencesPage.hero.lead}
      />

      <section className="shell py-14 lg:py-20">
        <Reveal>
          <ReferencesStrip />
        </Reveal>
        <Reveal className="mt-8">
          <p className="border-s-2 border-gold/60 ps-4 text-[12.5px] leading-relaxed text-steel">
            {referencesPage.note}
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}