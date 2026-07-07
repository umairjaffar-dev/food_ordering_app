import { z } from "zod";

/**
 * Client-side validation for the checkout form. Per the doc's Zod convention,
 * the exact same schema shape will be re-validated server-side once this form
 * posts to a real API route/Server Action in Step 7 — the frontend must never
 * be the only line of defense.
 */
export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name"),
  customerPhone: z
    .string()
    .trim()
    .regex(/^03\d{9}$/, "Enter a valid phone number (e.g. 03001234567)"),
  addressText: z.string().trim().min(5, "Please enter your delivery address"),
  lat: z.number(),
  lng: z.number(),
  paymentMethod: z.enum(["COD", "CARD"]),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
