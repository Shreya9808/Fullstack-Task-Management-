import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

//  1. ENCRYPT PASSWORD (before saving to database)
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
};

// 🔓 2. CHECK PASSWORD (login time)
export const verifyPassword = async (
  plainPassword: string, 
  hashedPassword: string
): Promise<boolean> => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

// 🎫 3. CREATE ACCESS TOKEN (short-lived - 15 minutes)
export const generateAccessToken = (userId: string): string => {
  return jwt.sign(
    { userId }, 
    process.env.JWT_ACCESS_SECRET as string, 
    { expiresIn: '15m' }
  );
};

// 🎫 4. CREATE REFRESH TOKEN (long-lived - 7 days)
export const generateRefreshToken = (userId: string): string => {
  return jwt.sign(
    { userId }, 
    process.env.JWT_REFRESH_SECRET as string, 
    { expiresIn: '7d' }
  );
};

// ✅ 5. VERIFY TOKEN (check if valid)
export const verifyToken = (token: string): string | null => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET as string);
    return (decoded as any).userId;
  } catch (error) {
    return null;
  }
};
