import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';

// MIDDLEWARE: Check if user is logged in
export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // 1. Get token from Authorization header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  // 2. No token? → Access denied
  if (!token) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }

  // 3. Verify token → Extract userId
  const userId = verifyToken(token);
  if (!userId) {
    res.status(403).json({ error: 'Invalid or expired token' });
    return;
  }

  // 4. ✅ Add userId to request → Let them pass
  (req as any).userId = userId;
  next();
};
