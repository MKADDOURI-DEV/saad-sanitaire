import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — SANITAIRES SAAD" },
      {
        name: "description",
        content:
          "Éditeur du site, propriété intellectuelle, données personnelles et responsabilité : les mentions légales de SANITAIRES SAAD SARL.",
      },
      { name: "robots", content: "index,follow" },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  const t = useContent();
  const { legalPage } = t;

  return (
    <>
      <PageHero eyebrow={legalPage.title} title={legalPage.title} lead={legalPage.intro} />

      <section className="shell max-w-3xl py-14 lg:py-20">
        <p className="text-[11px] uppercase tracking-[0.16em] text-steel/60">{legalPage.updated}</p>
        <div className="mt-10 space-y-10">
          {legalPage.sections.map((section) => (
            <article key={section.title} className="border-t border-border pt-6">
              <h2 className="font-heading text-[17px] font-semibold text-navy">{section.title}</h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-steel">{section.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}