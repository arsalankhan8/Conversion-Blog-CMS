import express from "express";
import rateLimit from "express-rate-limit";
import { login, ensureAdminExists } from "../controllers/authController.js";

const router = express.Router();

// On server start, ensure admin exists
ensureAdminExists();

// Rate limiting for login to prevent brute-force attacks
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 login requests per window
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many login attempts, please try again later." }
});

router.post("/login", loginLimiter, login);

export default router;
