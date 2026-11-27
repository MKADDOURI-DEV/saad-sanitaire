import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { projectImages } from "@/content/images";
import { useContent } from "@/lib/i18n";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function ProjectGrid({ limit }) {
  const t = useContent();
  const [active, setActive] = useState(null);
  const items = limit ? t.projects.slice(0, limit) : t.projects;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.04}>
            <ProjectCard project={project} onOpen={() => setActive(project)} />
          </Reveal>
        ))}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-5xl gap-0 border-navy/20 bg-navy p-0 text-white [&>button]:text-white/70 [&>button]:hover:text-white sm:rounded-none">
          {active && (
            <>
              <div className="relative w-full overflow-hidden">
                <Image
                  src={projectImages[active.id]}
                  alt={active.imageAlt}
                  className="h-[42vh] w-full object-cover sm:h-[52vh]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"
                />
              </div>
              <div className="p-6 sm:p-9">
                {active.partner && (
                  <span className="eyebrow text-gold-light">{active.partner}</span>
                )}
                <DialogTitle className="mt-2 font-heading text-xl font-semibold text-white sm:text-2xl">
                  {active.name}
                </DialogTitle>
                <DialogDescription className="mt-3 max-w-2xl text-[13px] leading-relaxed text-white/60">
                  {t.projectsPage.note}
                </DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}