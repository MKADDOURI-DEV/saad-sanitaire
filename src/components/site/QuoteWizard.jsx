import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2 } from "lucide-react";
import { submitRequest } from "@/lib/server-fns";
import { useContent, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9 ().-]{6,20}$/;
const inputClass =
  "h-11 w-full rounded-none border border-navy/15 bg-card px-3.5 text-[13px] text-navy outline-none transition-colors placeholder:text-steel/45 focus:border-gold focus:ring-1 focus:ring-gold/40";

const emptyData = {
  sector: "",
  services: [],
  name: "",
  email: "",
  phone: "",
  company: "",
  city: "",
  message: "",
};

export function QuoteWizard() {
  const t = useContent();
  const { lang } = useI18n();
  const copy = t.quotePage;
  const [step, setStep] = useState(0);
  const [data, setData] = useState(emptyData);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (key, value) => setData((current) => ({ ...current, [key]: value }));

  const toggleService = (title) =>
    setData((current) => ({
      ...current,
      services: current.services.includes(title)
        ? current.services.filter((item) => item !== title)
        : [...current.services, title],
    }));

  const validate = () => {
    const next = {};
    if (step === 0 && !data.sector) next.sector = copy.form.errors.sector;
    if (step === 1 && data.services.length === 0) next.services = copy.form.errors.services;
    if (step === 2) {
      if (data.name.trim().length < 2) next.name = copy.form.errors.required;
      if (!EMAIL_RE.test(data.email.trim())) next.email = copy.form.errors.email;
      if (!PHONE_RE.test(data.phone.trim())) next.phone = copy.form.errors.phone;
      if (data.message.trim().length < 20) next.message = copy.form.errors.message;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (validate()) setStep((current) => Math.min(current + 1, 2));
  };

  const goBack = () => {
    setErrors({});
    setStep((current) => Math.max(current - 1, 0));
  };

  const submit = async () => {
    if (!validate()) return;
    setStatus("sending");
    try {
      await submitRequest({
        data: {
          type: "devis",
          fullName: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          city: data.city,
          sector: data.sector,
          services: data.services,
          message: data.message,
          locale: lang,
        },
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-card p-8 sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-gold-deep" strokeWidth={1.5} />
        <h2 className="mt-5 font-heading text-xl font-semibold text-navy">
          {copy.success.title}
        </h2>
        <p className="mt-3 max-w-md text-[13px] leading-relaxed text-steel">{copy.success.text}</p>
        <button
          type="button"
          onClick={() => {
            setData(emptyData);
            setStep(0);
            setStatus("idle");
          }}
          className="mt-7 inline-flex h-11 items-center gap-2 border border-navy/20 px-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-navy hover:text-white"
        >
          {copy.success.again}
        </button>
      </div>
    );
  }

  return (
    <div className="border border-border bg-surface p-6 sm:p-8">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {copy.steps.map((item, index) => (
          <li key={item.title} className="flex items-center gap-3">
            {index > 0 && <span className="h-px w-6 bg-border" aria-hidden="true" />}
            <span
              className={cn(
                "flex h-6 w-6 items-center justify-center border text-[10px] font-semibold",
                index === step
                  ? "border-gold bg-gold text-navy"
                  : index < step
                    ? "border-navy/30 bg-navy text-white"
                    : "border-navy/15 text-navy/40",
              )}
            >
              {index < step ? <Check className="h-3 w-3" /> : index + 1}
            </span>
            <span
              className={cn(
                "text-[10px] font-semibold uppercase tracking-[0.14em]",
                index === step ? "text-navy" : "text-navy/40",
              )}
            >
              {item.title}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-8">
        {step === 0 && (
          <div>
            <h2 className="font-heading text-[16px] font-semibold text-navy">
              {copy.sectorLabel}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {copy.sectors.map((sector) => (
                <button
                  key={sector}
                  type="button"
                  onClick={() => {
                    update("sector", sector);
                    setErrors({});
                  }}
                  aria-pressed={data.sector === sector}
                  className={cn(
                    "h-16 border text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                    data.sector === sector
                      ? "border-gold bg-gold/10 text-navy"
                      : "border-navy/15 bg-card text-navy/60 hover:border-navy/35",
                  )}
                >
                  {sector}
                </button>
              ))}
            </div>
            {errors.sector && (
              <p className="mt-2 text-[11.5px] text-destructive">{errors.sector}</p>
            )}
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-heading text-[16px] font-semibold text-navy">
              {copy.servicesLabel}
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {t.services.map((service) => {
                const selected = data.services.includes(service.title);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      toggleService(service.title);
                      setErrors({});
                    }}
                    aria-pressed={selected}
                    className={cn(
                      "flex items-center justify-between gap-3 border px-4 py-3 text-start transition-colors",
                      selected
                        ? "border-gold bg-gold/10"
                        : "border-navy/15 bg-card hover:border-navy/35",
                    )}
                  >
                    <span>
                      <span className="block text-[12.5px] font-medium text-navy">
                        {service.title}
                      </span>
                      <span className="mt-0.5 block text-[10.5px] text-steel/70">
                        {service.short}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center border",
                        selected ? "border-gold bg-gold text-navy" : "border-navy/20",
                      )}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.services && (
              <p className="mt-2 text-[11.5px] text-destructive">{errors.services}</p>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-heading text-[16px] font-semibold text-navy">
              {copy.detailsLabel}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className="field-label">
                  {copy.form.name} *
                </label>
                <input
                  id="q-name"
                  value={data.name}
                  onChange={(event) => update("name", event.target.value)}
                  className={cn(inputClass, errors.name && "border-destructive")}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                />
                {errors.name && <p className="mt-1.5 text-[11.5px] text-destructive">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="q-email" className="field-label">
                  {copy.form.email} *
                </label>
                <input
                  id="q-email"
                  type="email"
                  value={data.email}
                  onChange={(event) => update("email", event.target.value)}
                  className={cn(inputClass, errors.email && "border-destructive")}
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="mt-1.5 text-[11.5px] text-destructive">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="q-phone" className="field-label">
                  {copy.form.phone} *
                </label>
                <input
                  id="q-phone"
                  type="tel"
                  value={data.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  className={cn(inputClass, errors.phone && "border-destructive")}
                  aria-invalid={Boolean(errors.phone)}
                  autoComplete="tel"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-[11.5px] text-destructive">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="q-company" className="field-label">
                  {copy.form.company}
                </label>
                <input
                  id="q-company"
                  value={data.company}
                  onChange={(event) => update("company", event.target.value)}
                  className={inputClass}
                  placeholder={copy.form.companyPlaceholder}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="q-city" className="field-label">
                  {copy.form.city}
                </label>
                <input
                  id="q-city"
                  value={data.city}
                  onChange={(event) => update("city", event.target.value)}
                  className={inputClass}
                  placeholder={copy.form.cityPlaceholder}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="q-message" className="field-label">
                  {copy.form.message} *
                </label>
                <textarea
                  id="q-message"
                  rows={5}
                  value={data.message}
                  onChange={(event) => update("message", event.target.value)}
                  className={cn(inputClass, "h-auto py-3", errors.message && "border-destructive")}
                  placeholder={copy.form.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="mt-1.5 text-[11.5px] text-destructive">{errors.message}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {status === "error" && (
        <p className="mt-5 border border-destructive/30 bg-destructive/5 px-4 py-3 text-[12px] text-destructive">
          {copy.form.error}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="inline-flex h-11 items-center gap-2 px-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/60 transition-colors hover:text-navy disabled:invisible"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.ui.back}
        </button>

        {step < 2 ? (
          <button
            type="button"
            onClick={goNext}
            className="inline-flex h-11 items-center gap-2 bg-navy px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold hover:text-navy"
          >
            {t.ui.next}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={status === "sending"}
            className="inline-flex h-11 items-center gap-2 bg-gold px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-gold-light disabled:opacity-60"
          >
            {status === "sending" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {status === "sending" ? t.ui.sending : copy.form.submit}
          </button>
        )}
      </div>

      <p className="mt-5 text-[10.5px] leading-relaxed text-steel/65">{copy.form.note}</p>
    </div>
  );
}