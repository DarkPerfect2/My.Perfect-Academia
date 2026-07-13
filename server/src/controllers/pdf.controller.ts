import { Request, Response } from 'express';
import { PDFResource } from '../models/PDFResource';

export const getAllPDFs = async (req: Request, res: Response) => {
  try {
    let pdfs = await PDFResource.find();

    if (pdfs.length === 0) {
      console.log("Seeding initial mock PDF resources...");
      await PDFResource.create([
        {
          title: "Guide de Survie du Développeur JavaScript",
          fileUrl: "https://www.w3.org/TR/html52/html52.pdf",
          category: "JavaScript"
        },
        {
          title: "Cheat Sheet CSS Flexbox & Grid par l'exemple",
          fileUrl: "https://www.w3.org/Style/CSS/Test/CSS3/Selectors/current/index.html",
          category: "CSS"
        }
      ]);
      pdfs = await PDFResource.find();
    }

    res.json(pdfs);
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de récupérer les ressources PDF', details: err.message });
  }
};
export default getAllPDFs;
