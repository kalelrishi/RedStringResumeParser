import express from 'express';
import cors from 'cors';
import resumeRoutes from './routes/resume.routes.js';

const app = express();

// CORS Configuration
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'http://localhost:5017',
    'https://redstringresumea.vercel.app',
    'https://redstringresumeparser.up.railway.app'
  ],
  credentials: true,
  optionsSuccessStatus: 200
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.use('/api', resumeRoutes);

export default app;

