import jwt from "jsonwebtoken";
import { users } from "./data/index.js";

export const JWT_SECRET = "super-secret-key-change-me";

export function generateToken(user) {
  return jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "1h" });
}

export function getUserFromToken(token) {
  try {
    const { userId } = jwt.verify(token, JWT_SECRET);
    return users.find(u => u.id === userId) || null;
  } catch {
    return null;
  }
}

export function requireAuth(context) {
  if (!context.user) throw new Error("Non authentifié — token JWT requis");
  return context.user;
}