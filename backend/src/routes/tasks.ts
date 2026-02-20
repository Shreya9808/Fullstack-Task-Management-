import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

// 🛡️ ALL TASK ROUTES NEED LOGIN
router.use(authenticateToken);

interface CreateTaskInput {
  title: string;
  description?: string;
}

// 📋 1. LIST TASKS (Pagination + Filter + Search)
router.get('/', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { page = '1', limit = '10', status, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    // Build filter
    const where: any = { userId };
    if (status) where.status = status as string;
    if (search) {
      where.title = { contains: search as string, mode: 'insensitive' };
    }

    // Get tasks + total count
    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip: Number(skip),
        take: Number(limit),
        orderBy: { createdAt: 'desc' }
      }),
      prisma.task.count({ where })
    ]);

    res.json({
      tasks,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ➕ 2. CREATE TASK
router.post('/', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { title, description } = req.body as CreateTaskInput;

    if (!title || title.length < 3) {
      return res.status(400).json({ error: 'Title must be 3+ characters' });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        userId,
        status: 'TODO'
      }
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: 'Invalid input' });
  }
});

// 👁️ 3. GET SINGLE TASK
router.get('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const task = await prisma.task.findFirst({
      where: {
        id: req.params.id,
        userId
      }
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ✏️ 4. UPDATE TASK
router.patch('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const data = req.body;

    const task = await prisma.task.updateMany({
      where: {
        id: req.params.id,
        userId
      },
      data
    });

    if (task.count === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task updated successfully' });
  } catch (error) {
    res.status(400).json({ error: 'Invalid input' });
  }
});

// 🗑️ 5. DELETE TASK
router.delete('/:id', async (req, res) => {
  try {
    const userId = (req as any).userId;
    const task = await prisma.task.deleteMany({
      where: {
        id: req.params.id,
        userId
      }
    });

    if (task.count === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 🔄 6. TOGGLE TASK STATUS (DONE ↔ TODO)
router.patch('/:id/toggle', async (req, res) => {
  try {
    const userId = (req as any).userId;
    
    const task = await prisma.task.findFirst({
      where: { id: req.params.id, userId }
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const newStatus = task.status === 'DONE' ? 'TODO' : 'DONE';
    
    const updatedTask = await prisma.task.update({
      where: { id: req.params.id },
      data: { status: newStatus }
    });

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
