import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Menu, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useContent } from "@/lib/i18n";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", key: "home" },
  { to: "/a-propos", key: "about" },
  { to: "/services", key: "services" },
  { to: "/realisations", key: "projects" },
  { to: "/equipe", key: "team" },
  { to: "/references", key: "references" },
  { to: "/contact", key: "contact" },
];

export function SiteHeader() {
  const t = useContent();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy text-white/60 md:block">
        <div className="shell flex h-9 items-center justify-between text-[10.5px] tracking-[0.12em]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-gold" strokeWidth={1.5} />
              {t.company.address}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href={t.company.phoneHref} className="flex items-center gap-2 transition-colors hover:text-gold-light">
              <Phone className="h-3 w-3 text-gold" strokeWidth={1.5} />
              {t.company.phone}
            </a>
            <a href={`mailto:${t.company.email}`} className="flex items-center gap-2 transition-colors hover:text-gold-light">
              <Mail className="h-3 w-3 text-gold" strokeWidth={1.5} />
              {t.company.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-border bg-background/95 backdrop-blur transition-shadow duration-300",
          scrolled && "shadow-[0_10px_30px_-24px_rgba(10,30,60,0.6)]",
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label={t.nav.home} className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn("nav-link", pathname === link.to && "nav-link-active")}
              >
                {t.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <LanguageSwitcher />
            <Link
              to="/devis"
              className="group inline-flex h-10 items-center gap-2 bg-navy px-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-gold hover:text-navy"
            >
              {t.ui.quote}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSwitcher />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label={t.ui.menu}
                className="flex h-11 w-11 items-center justify-center border border-navy/15 text-navy"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </SheetTrigger>
              <SheetContent side="right" className="w-[86vw] max-w-sm border-s border-border bg-background p-0">
                <SheetTitle className="sr-only">{t.ui.menu}</SheetTitle>
                <div className="border-b border-border px-6 py-5">
                  <Logo />
                </div>
                <nav className="flex flex-col px-6 py-4">
                  {links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "border-b border-border/70 py-3.5 font-heading text-sm font-medium text-navy/80 transition-colors hover:text-gold-deep",
                        pathname === link.to && "text-gold-deep",
                      )}
                    >
                      {t.nav[link.key]}
                    </Link>
                  ))}
                </nav>
                <div className="px-6 pb-8">
                  <Link
                    to="/devis"
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center justify-center gap-2 bg-navy text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
                  >
                    {t.ui.quote}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={t.company.phoneHref}
                    className="mt-3 flex h-12 items-center justify-center gap-2 border border-navy/20 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy"
                  >
                    <Phone className="h-4 w-4" />
                    {t.company.phone}
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}