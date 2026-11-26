import type { Request, Response, NextFunction } from "express";
import { verifyAuthToken } from "../utils/jwt.js";
import { JWT_SECRET } from "../config/env.js";

export interface UserPayload {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  iat?: number;
  exp?: number;
}

// Extend Express Request interface so req.user is recognized by TypeScript
declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export const auth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Invalid authorization header format. Expected 'Bearer <token>'" });
  }

  try {
    const decoded = verifyAuthToken(token, JWT_SECRET) as UserPayload;
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};