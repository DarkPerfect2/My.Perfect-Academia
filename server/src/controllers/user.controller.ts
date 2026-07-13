import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth';
import { User } from '../models/User';
import { updateUserSchema, updateProgressSchema, addXpSchema } from '../validators/user.validator';

export const getProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.auth?.userId;
    if (!userId) {
      return res.status(401).json({ error: 'Non authentifié' });
    }

    let user = await User.findOne({ clerkId: userId });
    
    if (!user) {
      user = new User({
        clerkId: userId,
        name: 'Nouvel Étudiant',
        email: `etudiant_${userId}@perfect-academia.com`,
        role: 'student',
        xp: 0,
        badges: ['Bienvenue'],
        streak: 1,
        progression: new Map(),
        favorites: [],
      });
      await user.save();
    }

    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de récupérer le profil', details: err.message });
  }
};

export const updateProfile = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.auth?.userId;
    const validation = updateUserSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ error: 'Données invalides', details: validation.error.format() });
    }

    const user = await User.findOneAndUpdate(
      { clerkId: userId },
      { $set: validation.data },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de mettre à jour le profil', details: err.message });
  }
};

export const updateCourseProgress = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.auth?.userId;
    const validation = updateProgressSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ error: 'Données de progression invalides', details: validation.error.format() });
    }

    const { courseId, percentage } = validation.data;
    const user = await User.findOne({ clerkId: userId });
    
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    user.progression.set(courseId, percentage);
    
    if (percentage === 100 && !user.badges.includes('Major de Promo')) {
      user.badges.push('Major de Promo');
      user.xp += 500;
    }

    await user.save();
    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de mettre à jour la progression', details: err.message });
  }
};

export const addXp = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.auth?.userId;
    const validation = addXpSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ error: 'Points d’XP invalides', details: validation.error.format() });
    }

    const { amount } = validation.data;
    const user = await User.findOne({ clerkId: userId });

    if (!user) {
      return res.status(404).json({ error: 'Utilisateur introuvable' });
    }

    user.xp += amount;

    if (user.xp >= 1000 && !user.badges.includes('As du Code')) {
      user.badges.push('As du Code');
    }
    if (user.xp >= 5000 && !user.badges.includes('Dev Céleste')) {
      user.badges.push('Dev Céleste');
    }

    await user.save();
    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de crédititer l’XP', details: err.message });
  }
};
