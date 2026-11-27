import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const requestSchema = z.object({
  type: z.enum(["contact", "devis"]),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().max(160),
  phone: z.string().trim().min(6).max(40),
  service: z.string().trim().max(80).optional(),
  services: z.array(z.string().trim().max(80)).max(6).optional(),
  sector: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  company: z.string().trim().max(120).optional(),
  subject: z.string().trim().max(160).optional(),
  message: z.string().trim().min(20).max(4000),
  locale: z.enum(["fr", "en", "ar"]).optional(),
});

export const submitRequest = createServerFn({ method: "POST" })
  .validator(requestSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();

    const record = await base44.entities.QuoteRequest.create({
      type: data.type,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      service: data.service || "",
      services: data.services || [],
      sector: data.sector || "",
      city: data.city || "",
      company: data.company || "",
      subject: data.subject || "",
      message: data.message,
      locale: data.locale || "fr",
      status: "new",
    });

    return { ok: true, id: record.id };
  });