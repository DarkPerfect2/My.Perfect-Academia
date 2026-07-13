import { Request, Response } from 'express';
import { getAICompletion } from '../ai/fallbackAI';

export const chatAssistant = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Le prompt est requis.' });
    }

    const aiRes = await getAICompletion({
      prompt,
      systemPrompt: "Tu es un tuteur d'ingénierie logicielle haut de gamme spécialisé en développement web fullstack, extrêmement pédagogue et encourageant. Tu donnes des conseils clairs, précis et structurés."
    });

    res.json(aiRes);
  } catch (err: any) {
    res.status(500).json({ error: 'Erreur de l’assistant IA', details: err.message });
  }
};

export const explainCode = async (req: Request, res: Response) => {
  try {
    const { code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Le code à expliquer est requis.' });
    }

    const prompt = `Voici du code écrit en ${language || 'JavaScript'} :\n\n\`\`\`\n${code}\n\`\`\`\n\nPeux-tu m'expliquer précisément ce que fait ce code, comment il fonctionne étape par étape, et s'il y a des améliorations de performance ou de sécurité à y apporter ?`;

    const aiRes = await getAICompletion({
      prompt,
      systemPrompt: "Tu es un relecteur de code senior d'élite. Tu analyses le code de manière chirurgicale, donnes des explications de haut niveau et proposes des pistes d'optimisation."
    });

    res.json(aiRes);
  } catch (err: any) {
    res.status(500).json({ error: 'Erreur de l’explication de code IA', details: err.message });
  }
};

export const generateExercise = async (req: Request, res: Response) => {
  try {
    const { topic, difficulty } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Le sujet de l’exercice est requis.' });
    }

    const prompt = `Génère un exercice d'entraînement sur le thème : "${topic}" avec une difficulté de niveau : "${difficulty || 'débutant'}". L'exercice doit contenir un énoncé clair, une liste de critères de réussite, et une correction détaillée cachée ou séparée.`;

    const aiRes = await getAICompletion({
      prompt,
      systemPrompt: "Tu es un créateur d'exercices académiques d'élite. Tu conçois des ateliers pratiques extrêmement formateurs, originaux, de difficulté progressive."
    });

    res.json(aiRes);
  } catch (err: any) {
    res.status(500).json({ error: 'Erreur de génération d’exercice', details: err.message });
  }
};

export const correctProject = async (req: Request, res: Response) => {
  try {
    const { projectTitle, studentCode } = req.body;
    if (!projectTitle || !studentCode) {
      return res.status(400).json({ error: 'Le titre du projet et le code de l’étudiant sont requis.' });
    }

    const prompt = `Veuillez évaluer et corriger le projet étudiant intitulé : "${projectTitle}".\n\nVoici le code soumis par l'étudiant :\n\n\`\`\`\n${studentCode}\n\`\`\`\n\nAttribuez une note fictive sur 20, lister les points forts, les erreurs de logique ou de syntaxe, et donnez des recommandations d'architecture professionnelles.`;

    const aiRes = await getAICompletion({
      prompt,
      systemPrompt: "Tu es un examinateur et jury de soutenance de diplôme d'État en ingénierie logicielle. Tu donnes des feedbacks extrêmement constructifs, bienveillants mais sans concession sur la qualité industrielle du code."
    });

    res.json(aiRes);
  } catch (err: any) {
    res.status(500).json({ error: 'Erreur de correction de projet', details: err.message });
  }
};
