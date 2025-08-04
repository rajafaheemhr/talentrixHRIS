import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { storage } from "../storage";
import type { User } from "../shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
const SALT_ROUNDS = 10;

export interface AuthUser {
  id: string;
  email: string;
  role: string;
  fullName: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(user: AuthUser): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      fullName: user.fullName,
    },
    JWT_SECRET,
    { expiresIn: "24h" }
  );
}

export function verifyToken(token: string): AuthUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthUser;
  } catch (error) {
    return null;
  }
}

export async function authenticateUser(email: string, password: string): Promise<{ user: AuthUser; token: string } | null> {
  const user = await storage.getUserByEmail(email);
  if (!user) return null;

  const isValid = await comparePassword(password, user.password);
  if (!isValid) return null;

  const authUser: AuthUser = {
    id: user.id,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
  };

  const token = generateToken(authUser);
  return { user: authUser, token };
}

export async function registerUser(userData: {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  role?: string;
}): Promise<{ user: AuthUser; token: string }> {
  const hashedPassword = await hashPassword(userData.password);
  
  const user = await storage.createUser({
    email: userData.email,
    password: hashedPassword,
    fullName: userData.fullName,
    phone: userData.phone || null,
    profileImage: null,
    role: userData.role || "candidate",
  });

  const authUser: AuthUser = {
    id: user.id,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
  };

  const token = generateToken(authUser);
  return { user: authUser, token };
}
