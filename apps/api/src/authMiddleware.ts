import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-replace-in-prod";

export interface AuthenticatedRequest extends Request{
    userId: string;
}

export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message: "unauthorized"});
    }

    const token = authHeader.split(" ")[1];

    try{

    } catch(err){
        console.log(err);
        res.status(500).json({ message: "internal server error" });

    }
}

export default authMiddleware
