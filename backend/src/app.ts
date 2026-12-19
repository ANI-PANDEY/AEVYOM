import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { initializeDatabase } from './db/database.js';
import { seedDatabase } from './data/seed.js';
import { apiRouter } from './routes/apiRoutes.js';

const FRONTEND_ORIGINS = (process.env.FRONTEND_ORIGIN ?? 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

initializeDatabase();
seedDatabase();

const app = express();

// Trust reverse proxy headers (e.g., Vercel) for accurate rate-limiting IPs
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors((req, callback) => {
    const origin = req.headers.origin;
    if (!origin) {
      callback(null, { origin: true, credentials: true });
      return;
    }

    let isSameHost = false;
    try {
      const originHost = new URL(origin).host;
      isSameHost = Boolean(req.headers.host && originHost === req.headers.host);
    } catch {
      isSameHost = false;
    }

    const allowed = [...FRONTEND_ORIGINS, 'http://127.0.0.1:3000', 'http://localhost:5173'];
    if (isSameHost || allowed.includes(origin) || origin.endsWith('.vercel.app')) {
      callback(null, {
        origin: true,
        methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
        credentials: true,
      });
      return;
    }

    callback(new Error('Not allowed by CORS'));
  })
);
app.use(express.json({ limit: '100kb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again shortly.' },
});

app.use('/api', apiLimiter, apiRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[AEVYOM API Error]', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
