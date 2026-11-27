import { createFileRoute } from "@tanstack/react-router";
import { Building2, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SANITAIRES SAAD, Casablanca" },
      {
        name: "description",
        content:
          "Contactez SANITAIRES SAAD : 06 61 18 90 88, +212 522 616271, sanitairesaad@yahoo.fr. 7 rue 12, Hay Tissir 2, Hay Mohamadi, Casablanca, Maroc.",
      },
      { property: "og:title", content: "Contact — SANITAIRES SAAD" },
      {
        property: "og:description",
        content: "Téléphone, email, adresse et formulaire de contact de SANITAIRES SAAD.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const t = useContent();
  const { contactPage } = t;
  const whatsappHref = `https://wa.me/212661189088?text=${encodeURIComponent(
    `${t.company.name} — ${t.ui.quote}`,
  )}`;

  return (
    <>
      <PageHero
        eyebrow={contactPage.hero.eyebrow}
        title={contactPage.hero.title}
        lead={contactPage.hero.lead}
      />

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="divide-y divide-border border-y border-border">
              <a
                href={t.company.phoneHref}
                className="group flex items-start gap-4 py-5 transition-colors"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-gold-deep transition-colors group-hover:border-gold">
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                    {contactPage.cards.phone}
                  </span>
                  <span className="mt-1 block font-heading text-[15px] font-semibold text-navy transition-colors group-hover:text-gold-deep">
                    {t.company.phone}
                  </span>
                </span>
              </a>

              <a href={t.company.landlineHref} className="group flex items-start gap-4 py-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-gold-deep transition-colors group-hover:border-gold">
                  <Building2 className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                    {contactPage.cards.landline}
                  </span>
                  <span className="mt-1 block font-heading text-[15px] font-semibold text-navy transition-colors group-hover:text-gold-deep">
                    {t.company.landline}
                  </span>
                </span>
              </a>

              <a href={`mailto:${t.company.email}`} className="group flex items-start gap-4 py-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-gold-deep transition-colors group-hover:border-gold">
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                    {contactPage.cards.email}
                  </span>
                  <span className="mt-1 block font-heading text-[15px] font-semibold text-navy transition-colors group-hover:text-gold-deep">
                    {t.company.email}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 py-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-gold-deep">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                    {contactPage.cards.address}
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-navy">
                    {t.company.address}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4 py-5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-gold-deep">
                  <User className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-steel/60">
                    {contactPage.cards.manager}
                  </span>
                  <span className="mt-1 block text-[13px] text-navy">
                    {t.company.manager} — {t.company.managerRole}
                  </span>
                </span>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 bg-gold px-6 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-gold-light"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              {contactPage.cards.whatsappText}
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="shell py-12 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-[17px] font-semibold text-navy">
              {contactPage.map.title}
            </h2>
            <p className="text-[11px] uppercase tracking-[0.16em] text-steel/60">
              {contactPage.map.note}
            </p>
          </div>
          <div className="mt-6 overflow-hidden border border-border">
            <iframe
              title={contactPage.map.title}
              src="https://maps.google.com/maps?q=7%20rue%2012%2C%20Hay%20Tissir%202%2C%20Hay%20Mohamadi%2C%20Casablanca%2C%20Maroc&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-[340px] w-full border-0 grayscale-[0.25]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=7+rue+12+Hay+Tissir+2+Hay+Mohamadi+Casablanca+Maroc"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:text-gold-deep"
          >
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
            {contactPage.map.open}
          </a>
        </div>
      </section>
    </>
  );
}