import { useContent } from "@/lib/i18n";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatCounter } from "@/components/site/StatCounter";

export function Stats() {
  const t = useContent();
  const { stats } = t.home;

  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="blueprint-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="shell relative py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow={stats.eyebrow}
              title={stats.title}
              tone="light"
              marker="33°35'N"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
              {stats.items.map((item) => (
                <StatCounter
                  key={item.label}
                  value={item.value}
                  prefix={item.prefix}
                  label={item.label}
                  isStatic={item.static}
                  tone="light"
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}