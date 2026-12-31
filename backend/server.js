
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import orderRoutes from "./routes/orderRoutes.js";
import connectDB from "./config/db.js";
import fishRoutes from "./routes/fishRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import fishCategoryRoutes from "./routes/fishCategoryRoutes.js";
dotenv.config();

// 1. Initialize Express
const app = express();

// 2. Middlewares
const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// 3. Health Check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fresh Catch API is running!",
  });
});

// 4. API Routes
app.use("/api/fish", fishRoutes);
app.use("/api/fish-categories", fishCategoryRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/settings", settingsRoutes);

// 5. Start Server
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
