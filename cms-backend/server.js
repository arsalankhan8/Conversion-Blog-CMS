import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.js";
import postsRoutes from "./src/routes/posts.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
connectDB();

// Helmet security headers (relax CORP so uploads can be used from frontend origin)
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(express.json());
app.use(morgan("dev"));

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5501",
  "https://cms.convrsion.com",
  "https://convrsion.com",
  "https://convrsion.com/"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));


// serve uploads statically
app.use("/uploads", express.static(path.join(__dirname, process.env.UPLOAD_DIR || "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/posts", postsRoutes);

// Global error handler to log full errors and return JSON details
// (helps debug 500s in production behind proxy)
app.use((err, req, res, next) => {
  console.error("UNHANDLED ERROR:", {
    message: err.message,
    stack: err.stack,
    path: req.path,
    body: req.body
  });
  res.status(500).json({
    message: "Internal server error",
    error: err.message,
    stack: err.stack
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
