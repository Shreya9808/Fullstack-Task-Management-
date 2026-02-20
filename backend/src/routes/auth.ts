import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { hashPassword, verifyPassword, generateAccessToken, generateRefreshToken } from '../utils/auth';

const router = Router();
export const prisma = new PrismaClient();


// 📝 1. REGISTER NEW USER
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Input validation
    if (!email || !password || password.length < 6) {
      return res.status(400).json({ error: 'Email and password (6+ chars) required' });
    }

    // ✅ Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // 🔒 Hash password + create user
    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword
      },
      select: { id: true, email: true } // Don't return password
    });

    // 🎫 Generate tokens
    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    // ✅ Send tokens to frontend
    res.status(201).json({
      user: { id: user.id, email: user.email },
      accessToken,
      refreshToken
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// 🔑 2. LOGIN EXISTING USER
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Find user
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 🔓 Check password
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 🎫 Generate tokens
    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    // ✅ Login success
    res.json({
      user: { id: user.id, email: user.email },
      accessToken,
      refreshToken
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});


// 🔄 3. REFRESH TOKEN (get new access token)
router.post('/refresh', async (req, res) => {
  try {
    const refreshToken = req.body.refreshToken;
    if (!refreshToken) {
      return res.status(401).json({ error: 'Refresh token required' });
    }

    // Verify refresh token (SIMPLIFIED for demo)
    const userId = refreshToken.split('.')[0]; // Demo logic
    const newAccessToken = generateAccessToken(userId);
    
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
});

// 🚪 4. LOGOUT (invalidate tokens - client-side only)
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});


export default router;
