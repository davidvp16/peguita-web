import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Basic health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// We will add routes here
import jobRoutes from './routes/jobRoutes';
import authRoutes from './routes/authRoutes';
import metadataRoutes from './routes/metadataRoutes';
import userRoutes from './routes/userRoutes';

app.use('/api/jobs', jobRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/metadata', metadataRoutes);
app.use('/api/users', userRoutes);


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
