import dotenv from "dotenv";
dotenv.config(); // 🔴 MUST BE FIRST

// ✅ Check your environment variables immediately
console.log("ENV CHECK:", {
  USER_NAME: process.env.USER_NAME,
  PASS_KEY_EXISTS: !!process.env.PASS_KEY,
  SENDER_EMAIL: process.env.SENDER_EMAIL,
});

import express from "express";
import connectDB from "./config/Db.js";
import authRoutes from "./Routes/authRoutes.js";
import studentRoutes from "./Routes/studentRoutes.js";
import blogRoutes from "./Routes/blogRoutes.js";
import cors from "cors";

const app = express();
const PORT = 5000;

/* ---------------- MIDDLEWARE ---------------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

/* ---------------- DATABASE ---------------- */
connectDB();

/* ---------------- ROUTES ---------------- */
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/student", studentRoutes);

/* ---------------- SERVER ---------------- */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
