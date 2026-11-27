import { clients } from "@/content/images";

export function ReferencesStrip() {
  return (
    <div className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((name) => (
        <div
          key={name}
          className="group flex min-h-[96px] items-center justify-center bg-card px-4 py-6 text-center transition-colors duration-300 hover:bg-surface"
        >
          <span
            className="font-heading text-[10.5px] font-semibold uppercase text-navy/55 transition-colors duration-300 group-hover:text-navy sm:text-[11.5px]"
            style={{ letterSpacing: "0.14em" }}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}