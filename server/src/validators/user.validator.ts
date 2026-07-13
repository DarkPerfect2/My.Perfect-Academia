import { z } from 'zod';

export const updateUserSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères").optional(),
  avatar: z.string().url("Format de l'avatar invalide").optional(),
});

export const updateProgressSchema = z.object({
  courseId: z.string({ required_error: "ID de la formation requis" }),
  percentage: z.number().min(0).max(100),
});

export const addXpSchema = z.object({
  amount: z.number().positive("L'XP doit être un montant positif"),
});
