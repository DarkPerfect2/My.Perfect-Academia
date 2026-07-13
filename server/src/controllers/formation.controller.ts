import { Request, Response } from 'express';
import { Formation } from '../models/Formation';
import { Chapter } from '../models/Chapter';
import { Lesson } from '../models/Lesson';
import { createFormationSchema } from '../validators/formation.validator';

export const getAllFormations = async (req: Request, res: Response) => {
  try {
    let formations = await Formation.find().populate({
      path: 'chapters',
      populate: { path: 'lessons' }
    });

    if (formations.length === 0) {
      console.log("Seeding initial mock formations for My.Perfect|Academia...");
      
      const l1 = await Lesson.create({
        title: "Introduction au HTML5",
        content: "Le HTML5 est le squelette de toute page web moderne. Nous allons découvrir les balises fondamentales comme header, section, footer.",
        codeExamples: ["<!DOCTYPE html>\n<html>\n<head>\n  <title>Ma Page</title>\n</head>\n<body>\n  <h1>Bienvenue !</h1>\n</body>\n</html>"],
        resources: ["Spécification HTML5 - w3.org"],
        order: 1
      });

      const l2 = await Lesson.create({
        title: "Introduction aux sélecteurs CSS3",
        content: "CSS permet de styliser les pages web. Nous allons apprendre à utiliser les classes, les identifiants et les sélecteurs imbriqués.",
        codeExamples: ["body {\n  background-color: #000;\n  color: #fff;\n}\nh1 {\n  color: #2997ff;\n}"],
        resources: ["MDN Web Docs - CSS Selectors"],
        order: 2
      });

      const c1 = await Chapter.create({
        title: "Bases du Développement Web",
        description: "Maîtriser les briques de base d'Internet : HTML5 et CSS3.",
        order: 1,
        duration: 120,
        lessons: [l1._id, l2._id]
      });

      const f1 = await Formation.create({
        title: "Formation Développeur Web Junior",
        description: "Devenez un développeur web complet en partant de zéro. Apprenez HTML5, CSS3, JavaScript, React et Node.js.",
        cover: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        level: "débutant",
        category: "Frontend",
        chapters: [c1._id],
        duration: 45
      });

      formations = await Formation.find().populate({
        path: 'chapters',
        populate: { path: 'lessons' }
      });
    }

    res.json(formations);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de récupérer les formations', details: err.message });
  }
};

export const getFormationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const formation = await Formation.findById(id).populate({
      path: 'chapters',
      populate: { path: 'lessons' }
    });

    if (!formation) {
      return res.status(404).json({ error: 'Formation introuvable' });
    }

    res.json(formation);
  } catch (err: any) {
    res.status(500).json({ error: 'Erreur lors de la récupération de la formation', details: err.message });
  }
};

export const createFormation = async (req: Request, res: Response) => {
  try {
    const validation = createFormationSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ error: 'Données invalides', details: validation.error.format() });
    }

    const newFormation = new Formation(validation.data);
    await newFormation.save();
    res.status(201).json(newFormation);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de créer la formation', details: err.message });
  }
};
