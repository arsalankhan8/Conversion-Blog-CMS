import User from "../models/User.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const ensureAdminExists = async () => {
  try {
    const email = process.env.ADMIN_EMAIL;
    const pw = process.env.ADMIN_PASSWORD;
    if (!email || !pw) {
      console.warn("ADMIN_EMAIL or ADMIN_PASSWORD not set - skipping admin auto-create");
      return;
    }
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email });
      await user.setPassword(pw);
      await user.save();
      console.log("Admin user created");
    }
  } catch (err) {
    console.error("ensureAdminExists error:", err);
  }
};

export const login = async (req, res) => {
  console.log("LOGIN REQUEST BODY:", req.body);
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      console.warn("Login failed: user not found:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const valid = await user.validatePassword(password);
    if (!valid) {
      console.warn("Login failed: invalid password for:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not defined");
      return res.status(500).json({ message: "Server JWT misconfiguration" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    console.log("LOGIN SUCCESS for:", email);
    res.json({ token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({
      message: "Internal server error during login",
      error: err.message,
      stack: err.stack
    });
  }
};
