import express, { Request, Response, NextFunction } from 'express';
import http from 'http';
import { Server as SocketServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import { setupSockets } from './sockets';

// Import des Routes
import userRoutes from './routes/user.routes';
import formationRoutes from './routes/formation.routes';
import projectRoutes from './routes/project.routes';
import pdfRoutes from './routes/pdf.routes';
import adminRoutes from './routes/admin.routes';
import aiRoutes from './routes/ai.routes';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new SocketServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

const PORT = process.env.PORT || 5000;

// Middlewares de Sécurité
app.use(helmet());
app.use(cors({
  origin: '*',
  credentials: true,
}));
app.use(express.json());

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limite à 100 requêtes par IP
  message: 'Trop de requêtes depuis cette adresse IP, veuillez réessayer plus tard.',
});
app.use('/api', limiter);

// Connexion Base de Données
connectDB();

// Configurer Socket.io de manière avancée
setupSockets(io);

// Partager Socket.io avec les requêtes Express
app.use((req: any, res: any, next: NextFunction) => {
  req.io = io;
  next();
});

// Enregistrement des Routes de l'API REST
app.use('/api/users', userRoutes);
app.use('/api/formations', formationRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/pdfs', pdfRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

// Routes de Base
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Bienvenue sur l’API My.Perfect|Academia' });
});

// Gestion Globale des Erreurs
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Une erreur interne est survenue sur le serveur.',
  });
});

// Lancement du Serveur
server.listen(PORT, () => {
  console.log(`My.Perfect|Academia Backend opérationnel sur le port: ${PORT}`);
});
