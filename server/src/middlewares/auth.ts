import { Request, Response, NextFunction } from 'express';
import { createClerkClient } from '@clerk/clerk-sdk-node';

const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY || 'sk_test_placeholder',
});

export interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    sessionClaims?: any;
  };
}

export const requireAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      if (process.env.NODE_ENV === 'development' || !process.env.CLERK_SECRET_KEY) {
        console.warn("Clerk Token absent: Utilisation du mode invité/développement");
        req.auth = { userId: 'user_dev_placeholder' };
        return next();
      }
      return res.status(401).json({ error: 'Accès non autorisé. Token manquant.' });
    }

    const token = authHeader.split(' ')[1];
    const session = await clerkClient.sessions.verifySession(token, token);
    if (!session) {
      return res.status(401).json({ error: 'Session Clerk invalide ou expirée.' });
    }

    req.auth = {
      userId: session.userId,
    };
    
    next();
  } catch (err: any) {
    console.error('Erreur Middleware Authentification Clerk:', err);
    if (process.env.NODE_ENV === 'development') {
      req.auth = { userId: 'user_dev_placeholder' };
      return next();
    }
    res.status(401).json({ error: 'Accès non autorisé. Token invalide.' });
  }
};
