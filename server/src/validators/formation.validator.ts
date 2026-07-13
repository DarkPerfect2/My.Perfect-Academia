import { z } from 'zod';

export const createFormationSchema = z.object({
  title: z.string().min(3, "Le titre doit faire au moins 3 caractères"),
  description: z.string().min(10, "La description doit faire au moins 10 caractères"),
  cover: z.string().url("Format d'image de couverture invalide"),
  level: z.enum(['débutant', 'intermédiaire', 'avancé']),
  category: z.string().min(2, "Catégorie requise"),
  duration: z.number().positive("La durée doit être positive"),
});

export const createChapterSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  order: z.number().nonnegative(),
  duration: z.number().positive(),
});

export const createLessonSchema = z.object({
  title: z.string().min(3),
  content: z.string().min(10),
  codeExamples: z.array(z.string()).optional(),
  resources: z.array(z.string()).optional(),
  order: z.number().nonnegative(),
});
