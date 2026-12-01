import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100),
  email: z.email('Enter a valid email address.').max(254),
  message: z.string().trim().min(15, 'Add at least 15 characters about the project.').max(3000),
  website: z.string().max(0).optional(),
});
export type ContactFields = z.infer<typeof contactSchema>;
