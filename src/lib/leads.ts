import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20).regex(/^[+\d\s()-]+$/, "Enter a valid phone number"),
  interest: z.string().max(60).optional(),
  budget: z.string().max(60).optional(),
  message: z.string().max(1000).optional(),
  property: z.string().max(120).optional(),
  source: z.string().max(60),
});
export type Lead = z.infer<typeof leadSchema>;

// Standalone: no database. Leads are validated here and sent straight to WhatsApp by the form.
export function submitLead(input: Lead) {
  const r = leadSchema.safeParse(input);
  if (!r.success) throw new Error(r.error.issues[0]?.message ?? "Enter a valid phone number");
  return r.data;
}
