import { Maximize2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import { projectImages } from "@/content/images";
import { useContent } from "@/lib/i18n";

export function ProjectCard({ project, onOpen }) {
  const t = useContent();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${t.ui.openProject} — ${project.name}`}
      className="group relative block w-full overflow-hidden border border-border bg-navy text-start"
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <Image
          src={projectImages[project.id]}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <span className="block">
          {project.partner && (
            <span className="eyebrow block text-gold-light">{project.partner}</span>
          )}
          <span className="mt-2 block font-heading text-[15px] font-semibold leading-tight text-white sm:text-base">
            {project.name}
          </span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-white/70 transition-colors duration-300 group-hover:border-gold group-hover:text-gold">
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      </span>
    </button>
  );
}