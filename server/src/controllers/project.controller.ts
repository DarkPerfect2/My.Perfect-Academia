import { Request, Response } from 'express';
import { Project } from '../models/Project';

export const getAllProjects = async (req: Request, res: Response) => {
  try {
    let projects = await Project.find();

    if (projects.length === 0) {
      console.log("Seeding initial mock projects...");
      await Project.create([
        {
          title: "Intégration d'une Maquette de Portfolio Apple Style",
          description: "Créer un portfolio développeur interactif et ultra-premium inspiré du design minimaliste d'Apple.",
          level: "débutant",
          technologies: ["HTML5", "CSS3", "Framer Motion"],
          screenshots: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80"],
          steps: [
            "Analyse de la structure de navigation globale et grille",
            "Mise en place du Glassmorphism avec CSS",
            "Ajout de transitions fluides avec Framer Motion",
            "Optimisation responsive pour le mobile"
          ]
        },
        {
          title: "Clone SaaS de Dashboard de Statistiques Éducatives",
          description: "Concevoir un système complet de gestion d'études avec visualisation de progression en temps réel.",
          level: "intermédiaire",
          technologies: ["React", "TypeScript", "TailwindCSS", "Socket.io"],
          screenshots: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80"],
          steps: [
            "Conception du modèle de données de suivi",
            "Développement de la Sidebar interactive",
            "Connexion en temps réel pour synchroniser l'activité",
            "Déploiement du client sur Vercel"
          ]
        }
      ]);
      projects = await Project.find();
    }

    res.json(projects);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de récupérer les projets', details: err.message });
  }
};
export default getAllProjects;
