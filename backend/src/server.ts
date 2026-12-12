import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { initializeDatabase } from './db/database.js';
import { seedDatabase } from './data/seed.js';
import { apiRouter } from './routes/apiRoutes.js';

const PORT = Number(process.env.PORT ?? 5000);
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? 'http://localhost:3000';

initializeDatabase();
seedDatabase();

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: [FRONTEND_ORIGIN, 'http://127.0.0.1:3000', 'http://localhost:5173'],
    methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
    credentials: true,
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

app.listen(PORT, () => {
  console.log(`AEVYOM Backend API listening on http://localhost:${PORT}`);
});
