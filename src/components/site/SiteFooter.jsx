import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { useContent } from "@/lib/i18n";
import { clients } from "@/content/images";

const navLinks = [
  { to: "/", key: "home" },
  { to: "/a-propos", key: "about" },
  { to: "/realisations", key: "projects" },
  { to: "/equipe", key: "team" },
  { to: "/references", key: "references" },
  { to: "/contact", key: "contact" },
];

export function SiteFooter() {
  const t = useContent();
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mt-auto bg-navy text-white">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-white/55">{t.footer.tagline}</p>
          <p className="mt-6 font-mono text-[10px] tracking-[0.18em] text-gold/70">
            {clients.join(" · ")}
          </p>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
            {t.footer.navTitle}
          </h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-[13px] text-white/60 transition-colors hover:text-white"
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
            {t.footer.servicesTitle}
          </h3>
          <ul className="mt-5 space-y-3">
            {t.services.map((service) => (
              <li key={service.id}>
                <Link
                  to="/services"
                  hash={service.id}
                  className="text-[13px] text-white/60 transition-colors hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
            {t.footer.contactTitle}
          </h3>
          <ul className="mt-5 space-y-4 text-[13px] text-white/60">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
              <span>{t.company.address}</span>
            </li>
            <li>
              <a href={t.company.phoneHref} className="flex gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                {t.company.phone}
              </a>
            </li>
            <li>
              <a href={t.company.landlineHref} className="flex gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                {t.company.landline}
              </a>
            </li>
            <li>
              <a href={`mailto:${t.company.email}`} className="flex gap-3 transition-colors hover:text-white">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                {t.company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t.company.legal}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/mentions-legales" className="transition-colors hover:text-white/70">
              {t.footer.legal}
            </Link>
            <Link to="/devis" className="transition-colors hover:text-white/70">
              {t.ui.quote}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}