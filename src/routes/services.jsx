import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { serviceImages } from "@/content/images";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Nos services — Plomberie, climatisation, piscine, désenfumage, ventilation, chauffage" },
      {
        name: "description",
        content:
          "Les six installations techniques de SANITAIRES SAAD : plomberie sanitaire, climatisation, piscine, désenfumage, ventilation et chauffage pour le résidentiel, le commercial et l'industriel au Maroc.",
      },
      { property: "og:title", content: "Nos services — SANITAIRES SAAD" },
      {
        property: "og:description",
        content:
          "Plomberie sanitaire, climatisation, piscine, désenfumage, ventilation et chauffage : six pôles techniques maîtrisés.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const t = useContent();

  return (
    <>
      <PageHero
        eyebrow={t.servicesPage.hero.eyebrow}
        title={t.servicesPage.hero.title}
        lead={t.servicesPage.hero.lead}
        marker="06"
      />

      <div className="shell py-14 lg:py-20">
        <div className="space-y-14 lg:space-y-20">
          {t.services.map((service, index) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-28 grid gap-8 border-t border-border pt-10 lg:grid-cols-2 lg:gap-14"
              >
                <div className={cn("overflow-hidden bg-navy/5", index % 2 === 1 && "lg:order-2")}>
                  <Image
                    src={serviceImages[service.id]}
                    alt={service.imageAlt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className={cn("flex flex-col justify-center", index % 2 === 1 && "lg:order-1")}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-gold-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-6 bg-gold/50" aria-hidden="true" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                      {service.short}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-[1.5rem] font-semibold leading-tight tracking-tight text-navy sm:text-[1.85rem]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[14px] leading-relaxed text-steel">{service.description}</p>

                  <ul className="mt-6 divide-y divide-border border-y border-border">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 py-2.5">
                        <span className="h-1 w-1 shrink-0 bg-gold" aria-hidden="true" />
                        <span className="text-[12.5px] text-navy/75">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/devis"
                    className="group mt-7 inline-flex h-11 w-fit items-center gap-2 bg-navy px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-gold hover:text-navy"
                  >
                    {t.ui.quote}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <div>
            <h2 className="font-heading text-[15px] font-semibold text-navy">
              {t.servicesPage.note.title}
            </h2>
            <p className="mt-1.5 text-[12.5px] text-steel">{t.servicesPage.note.text}</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center border border-navy/20 px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            {t.ui.contact}
          </Link>
        </div>
      </div>

      <CtaBand />
    </>
  );
}