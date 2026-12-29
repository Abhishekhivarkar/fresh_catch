import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fishRoutes from "./routes/fishRoutes.js";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
dotenv.config();
app.use(express.json());
app.use(cookieParser());
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fresh Catch API is running!",
  });
});
app.use("/api/fish", fishRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/fish", fishRoutes);
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();