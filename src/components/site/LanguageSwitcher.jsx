import { LANGUAGES, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ tone = "dark", className }) {
  const { lang, setLang, content } = useI18n();
  return (
    <div
      role="group"
      aria-label={content.ui.language}
      className={cn("flex items-center gap-1.5", className)}
    >
      {LANGUAGES.map((language, index) => (
        <span key={language.code} className="flex items-center gap-1.5">
          {index > 0 && (
            <span
              aria-hidden="true"
              className={cn("text-[9px]", tone === "light" ? "text-white/25" : "text-navy/20")}
            >
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(language.code)}
            aria-pressed={lang === language.code}
            aria-label={language.name}
            className={cn(
              "px-0.5 py-1 text-[10px] font-semibold tracking-[0.14em] transition-colors duration-200",
              lang === language.code
                ? tone === "light"
                  ? "text-gold-light"
                  : "text-gold-deep"
                : tone === "light"
                  ? "text-white/50 hover:text-white"
                  : "text-navy/45 hover:text-navy",
            )}
          >
            {language.label}
          </button>
        </span>
      ))}
    </div>
  );
}