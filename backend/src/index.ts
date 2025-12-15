import express, { Express } from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database';
import authRoutes from './api/auth.routes';
import workspaceRoutes from './api/workspace.routes';
import personalRoutes from './api/personal.routes';
import profileRoutes from './api/profile.routes';
import { env } from './config/env';

const app: Express = express();

const corsOrigins = env.corsOrigins.length === 1 ? env.corsOrigins[0] : env.corsOrigins;

// Middleware
app.use(cors({
  origin: corsOrigins
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/workspace', workspaceRoutes);
app.use('/api/personal', personalRoutes);
app.use('/api/profile', profileRoutes);
// app.use('/api/ai', aiRoutes);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

// Start server
const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();

    app.listen(env.port, () => {
      console.log(`🚀 AIO² Backend running on http://localhost:${env.port}`);
      console.log(`Environment: ${env.nodeEnv}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
