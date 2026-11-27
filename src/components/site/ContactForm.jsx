import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitRequest } from "@/lib/server-fns";
import { useContent, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9 ().-]{6,20}$/;

const inputClass =
  "h-11 w-full rounded-none border border-navy/15 bg-card px-3.5 text-[13px] text-navy outline-none transition-colors placeholder:text-steel/45 focus:border-gold focus:ring-1 focus:ring-gold/40";

function Field({ label, error, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[11.5px] text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const t = useContent();
  const { lang } = useI18n();
  const copy = t.contactPage.form;
  const [status, setStatus] = useState("idle");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, copy.errors.required),
        email: z.string().trim().regex(EMAIL_RE, copy.errors.email),
        phone: z.string().trim().regex(PHONE_RE, copy.errors.phone),
        service: z.string().min(1, copy.errors.required),
        subject: z.string().trim().min(3, copy.errors.required),
        message: z.string().trim().min(20, copy.errors.message),
      }),
    [copy],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", service: "", subject: "", message: "" },
  });

  const onSubmit = async (values) => {
    setStatus("sending");
    try {
      await submitRequest({
        data: {
          type: "contact",
          fullName: values.name,
          email: values.email,
          phone: values.phone,
          service: values.service,
          subject: values.subject,
          message: values.message,
          locale: lang,
        },
      });
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-start justify-center border border-gold/40 bg-card p-8">
        <CheckCircle2 className="h-8 w-8 text-gold-deep" strokeWidth={1.5} />
        <p className="mt-5 font-heading text-[15px] font-semibold text-navy">{copy.success}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-navy underline-offset-4 hover:underline"
        >
          {t.ui.back}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-border bg-surface p-6 sm:p-8"
    >
      <h2 className="font-heading text-[17px] font-semibold text-navy">{copy.title}</h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-steel">{copy.lead}</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={`${copy.name} *`} htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            {...register("name")}
            className={cn(inputClass, errors.name && "border-destructive")}
            placeholder={copy.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </Field>

        <Field label={`${copy.email} *`} htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            {...register("email")}
            className={cn(inputClass, errors.email && "border-destructive")}
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>

        <Field label={`${copy.phone} *`} htmlFor="phone" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className={cn(inputClass, errors.phone && "border-destructive")}
            placeholder={copy.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
        </Field>

        <Field label={`${copy.service} *`} htmlFor="service" error={errors.service?.message}>
          <select
            id="service"
            {...register("service")}
            className={cn(inputClass, "appearance-none", errors.service && "border-destructive")}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            defaultValue=""
          >
            <option value="" disabled>
              {copy.servicePlaceholder}
            </option>
            {t.services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field label={`${copy.subject} *`} htmlFor="subject" error={errors.subject?.message}>
            <input
              id="subject"
              {...register("subject")}
              className={cn(inputClass, errors.subject && "border-destructive")}
              placeholder={copy.subjectPlaceholder}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "subject-error" : undefined}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field label={`${copy.message} *`} htmlFor="message" error={errors.message?.message}>
            <textarea
              id="message"
              rows={5}
              {...register("message")}
              className={cn(inputClass, "h-auto py-3", errors.message && "border-destructive")}
              placeholder={copy.messagePlaceholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 border border-destructive/30 bg-destructive/5 px-4 py-3 text-[12px] text-destructive">
          {copy.error}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center gap-2 bg-navy px-7 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-gold hover:text-navy disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          {status === "sending" ? t.ui.sending : copy.submit}
        </button>
        <p className="max-w-sm text-[11px] leading-relaxed text-steel/70">{copy.note}</p>
      </div>
    </form>
  );
}