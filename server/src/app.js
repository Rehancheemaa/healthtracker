import express, { json } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { FRONTEND_URL } from './config/env';

// Import routes
import authRoutes from './routes/authRoutes';
import childRoutes from './routes/childRoutes';
import petRoutes from './routes/petRoutes';
import vaccineRoutes from './routes/vaccineRoutes';
import recordRoutes from './routes/recordRoutes';
import notificationRoutes from './routes/notificationRoutes';

const app = express();

// Middleware
app.use(json());
app.use(helmet());
app.use(morgan('dev'));
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/children', childRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/vaccines', vaccineRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/notifications', notificationRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    ...(process.env.NODE_ENV === 'development' && { error: err.message })
  });
});

export default app;
