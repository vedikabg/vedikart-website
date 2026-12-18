import { z } from "zod";

export const enquirySchema = z.object({
  type: z.enum(["contact", "artwork", "print", "commission"]),
  artwork: z.string().trim().max(200).optional(),
  option: z.string().trim().max(200).optional(),
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().max(3000).optional(),
  details: z.record(z.string(), z.string().max(500)).default({}),
  website: z.string().max(200).optional(), // honeypot
  reference: z
    .object({
      name: z.string().max(200),
      type: z.string().regex(/^image\//, "Reference must be an image"),
      base64: z.string().max(7_000_000, "Image must be under 5 MB"),
    })
    .optional(),
});
export type EnquiryInput = z.input<typeof enquirySchema>;

export const adminSchema = z.object({ password: z.string().min(1).max(200) });
