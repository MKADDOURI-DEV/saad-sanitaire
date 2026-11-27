import { Reveal } from "./Reveal";
import { ServiceCard } from "./ServiceCard";
import { useContent } from "@/lib/i18n";

export function ServicesGrid({ limit }) {
  const t = useContent();
  const items = limit ? t.services.slice(0, limit) : t.services;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service, index) => (
        <Reveal key={service.id} delay={index * 0.05} className="h-full">
          <ServiceCard service={service} index={index} />
        </Reveal>
      ))}
    </div>
  );
}