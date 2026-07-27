import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { env } from "../env.js";

const JWT_SECRET = env.JWT_SECRET;

declare global {  
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}


export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ message: "unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token!, JWT_SECRET) as unknown as {
      userId: string;
    };
    req.userId = decoded.userId;
    next();
  } catch (err) {
    console.log(err);
    res.status(401).json({ message: "invalid token" });
  }
};

export default authMiddleware;
