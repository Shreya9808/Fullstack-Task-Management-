import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth';
import taskRoutes from './routes/tasks';        
import { authenticateToken } from './middleware/auth';

const app = express();
const PORT = 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());

// 📡 ALL ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);             

// 🧪 Test routes (KEEP for now)
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Task Management API Complete!',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      tasks: 'GET/POST /api/tasks (auth required)'
    }
  });
});

app.listen(PORT, () => {
  console.log(`✅ FULL BACKEND READY: http://localhost:${PORT}`);
  console.log(`🔐 Auth: POST /api/auth/register, /login`);
  console.log(`📝 Tasks: GET/POST/PATCH/DELETE /api/tasks`);
});
