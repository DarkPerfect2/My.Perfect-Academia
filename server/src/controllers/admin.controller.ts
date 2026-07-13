import { Request, Response } from 'express';
import { User } from '../models/User';
import { Formation } from '../models/Formation';

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalFormations = await Formation.countDocuments();
    
    const activeUsers = await User.countDocuments({ xp: { $gt: 100 } });
    
    const users = await User.find({}, { progression: 1 });
    let totalProgressPercent = 0;
    let progressCount = 0;

    users.forEach((u) => {
      if (u.progression) {
        u.progression.forEach((val) => {
          totalProgressPercent += val;
          progressCount++;
        });
      }
    });

    const averageProgression = progressCount > 0 ? Math.round(totalProgressPercent / progressCount) : 0;

    res.json({
      totalUsers,
      totalFormations,
      activeUsers,
      averageProgression,
      formationsPopularity: [
        { name: "Formation Développeur Web Junior", students: totalUsers }
      ]
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Impossible de calculer les statistiques d’administration', details: err.message });
  }
};
