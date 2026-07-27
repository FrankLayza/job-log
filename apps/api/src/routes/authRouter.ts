import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prisma.js";
import authMiddleware from "../middleware/authMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";
import { RegisterSchema, LoginSchema } from "@job-log/shared";

const authRouter = express.Router();
const JWT_SECRET = process.env.JWT_SECRET!;

//signup
authRouter.post("/register", validateMiddleware(RegisterSchema), async (req, res) => {
  const { email, password, name } = req.body;
 
  try {
    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return res.json({
        message: "user already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    const token = jwt.sign({ userId: newUser.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    const { password: _, ...userWithoutPassword } = newUser;

    res.json({
      message: "user created",
      token,
      user: userWithoutPassword,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "internal server error" });
  }
});

//login
authRouter.post("/login", validateMiddleware(LoginSchema), async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (
      !existingUser ||
      !(await bcrypt.compare(password, existingUser.password))
    ) {
      return res.status(401).json({
        message: "invalid user or password",
      });
    }

  
    const token = jwt.sign({ userId: existingUser.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login Successful",
      token,
      user: existingUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error during login" });
  }
});

//logout
authRouter.post("/logout", authMiddleware, async (req, res) => {
  try {
    return res.json({
      message: "Successfully logged out",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error during logout" });
  }
});

export default authRouter;
