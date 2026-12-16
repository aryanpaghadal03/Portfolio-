import path from 'node:path';
import fs from 'node:fs';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { rateLimit } from 'express-rate-limit';
import mongoose from 'mongoose';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import projectRoutes from './routes/projects.js';
import skillRoutes from './routes/skills.js';
import experienceRoutes from './routes/experience.js';
import contactRoutes from './routes/contact.js';
import profileRoutes from './routes/profile.js';

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", ...env.clientUrls],
      },
    },
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || env.clientUrls.includes('*') || env.clientUrls.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} not allowed by CORS`));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.nodeEnv === 'test' ? 1000 : 300,
  message: { success: false, message: 'Too many requests, please try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(compression());

if (env.nodeEnv !== 'test') {
  app.use(morgan('combined'));
}

app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'Portfolio API',
    health: '/health',
  });
});

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

const GITHUB_RESUME_RAW_URL =
  'https://raw.githubusercontent.com/aryanpaghadal03/aryanpaghadal03/main/Aryan_Paghdal%20Resume.pdf';

app.get('/api/resume', async (_req, res) => {
  if (env.nodeEnv !== 'test') {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const upstream = await fetch(GITHUB_RESUME_RAW_URL, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Portfolio-Server' },
      });
      clearTimeout(timer);

      if (upstream.ok) {
        const arrayBuf = await upstream.arrayBuffer();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="Aryan_Paghadal_Resume.pdf"');
        res.send(Buffer.from(arrayBuf));
        return;
      }
    } catch {
      // Fall back to local synced resume PDF if GitHub is unreachable
    }
  }

  const candidates = [
    path.resolve(process.cwd(), 'assets', 'Aryan_Paghdal_Resume.pdf'),
    path.resolve(process.cwd(), '..', 'Aryan_Paghdal Resume.pdf'),
    path.resolve(process.cwd(), '..', 'client', 'public', 'resume.pdf'),
  ];
  const resumePath = candidates.find((p) => fs.existsSync(p));
  if (!resumePath) {
    res.status(404).json({ success: false, message: 'Resume file not found' });
    return;
  }
  res.download(resumePath, 'Aryan_Paghadal_Resume.pdf');
});

app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/profile', profileRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
