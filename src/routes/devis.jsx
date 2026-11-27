import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { QuoteWizard } from "@/components/site/QuoteWizard";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/devis")({
  head: () => ({
    meta: [
      { title: "Demander un devis — SANITAIRES SAAD" },
      {
        name: "description",
        content:
          "Demandez un devis pour vos installations techniques : plomberie, climatisation, piscine, désenfumage, ventilation ou chauffage. Réponse par l'équipe SANITAIRES SAAD.",
      },
      { property: "og:title", content: "Demander un devis — SANITAIRES SAAD" },
      {
        property: "og:description",
        content: "Décrivez votre projet en trois étapes et recevez une proposition technique.",
      },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const t = useContent();
  const { quotePage } = t;

  return (
    <>
      <PageHero
        eyebrow={quotePage.hero.eyebrow}
        title={quotePage.hero.title}
        lead={quotePage.hero.lead}
        marker="03"
      />

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <Reveal>
            <ol className="divide-y divide-border border-y border-border">
              {quotePage.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 py-5">
                  <span className="font-mono text-[11px] text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-heading text-[14px] font-semibold text-navy">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-[12.5px] leading-relaxed text-steel">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6 border border-border bg-card p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                {t.contactPage.cards.phone}
              </p>
              <a
                href={t.company.phoneHref}
                className="mt-2 flex items-center gap-2 font-heading text-[16px] font-semibold text-navy transition-colors hover:text-gold-deep"
              >
                <Phone className="h-4 w-4 text-gold-deep" strokeWidth={1.5} />
                {t.company.phone}
              </a>
              <p className="mt-2 text-[11.5px] text-steel/70">{t.company.address}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <QuoteWizard />
          </Reveal>
        </div>
      </section>
    </>
  );
}