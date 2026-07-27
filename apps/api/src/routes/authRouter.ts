import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";
import { RegisterSchema, LoginSchema } from "@job-log/shared";
import { register, login } from "../controllers/authController.js";

const authRouter = express.Router();

//signup
authRouter.post("/register", validateMiddleware(RegisterSchema), register );

//login
authRouter.post("/login", validateMiddleware(LoginSchema), login);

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
