import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export function StatCounter({ value, prefix = "", label, isStatic = false, tone = "dark" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(isStatic ? value : 0);
  const light = tone === "light";

  useEffect(() => {
    if (!inView || isStatic) return undefined;
    const duration = 1100;
    const started = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isStatic, value]);

  return (
    <div ref={ref} className="flex flex-col">
      <span
        className={cn(
          "font-heading text-3xl font-semibold tabular-nums sm:text-4xl",
          light ? "text-gold-light" : "text-navy",
        )}
      >
        {prefix}
        {display}
      </span>
      <span
        className={cn(
          "mt-2 text-[10.5px] uppercase leading-snug",
          light ? "text-white/55" : "text-steel/80",
        )}
        style={{ letterSpacing: "0.16em" }}
      >
        {label}
      </span>
    </div>
  );
}