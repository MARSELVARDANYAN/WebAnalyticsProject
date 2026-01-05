import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import sessionRoutes from "./src/routes/sessions.js";
import { connectDB } from "./config/db.js";
import { fileURLToPath } from "url";
import path from "path";
import { corsMiddleware } from "./src/security/corsConfig.js";
import { globalRateLimiter } from "./src/security/rateLimiters.js";
import { botDetectorMiddleware } from "./src/security/botAgents.js";
import { errorHandler } from "./src/security/errorHandlers.js";

dotenv.config();
process.removeAllListeners("warning");

connectDB();
const app = express();

app.use(globalRateLimiter);

app.use(botDetectorMiddleware);

app.use(corsMiddleware);

app.use(express.json({ limit: "5mb" }));

app.use("/api/sessions", sessionRoutes);

app.get("/", (req, res) => {
  res.send("Web Tracker Backend Running");
});

const APP_NAME = "my_app";
app.get(`/tracker/v1/${APP_NAME}/tracker.js`, corsMiddleware, (req, res) => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const filePath = path.join(
    __dirname,
    "..",
    "tracker",
    "dist",
    "tracker.min.js"
  );

  res.setHeader("Content-Type", "application/javascript");
  res.setHeader("Cache-Control", "public, max-age=3600");

  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error sending tracker.js:", err);
      res.status(err.status || 500).end();
    }
  });
});

app.get(`/tracker/v1/${APP_NAME}/tracker.js.map`, (req, res) => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const filePath = path.join(
    __dirname,
    "..",
    "tracker",
    "dist",
    "tracker.min.js.map"
  );

  res.setHeader("Content-Type", "application/json");
  res.sendFile(filePath);
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

const shutdown = async (signal) => {
  console.log(`Received ${signal}. Closing server and MongoDB connection...`);
  server.close(async () => {
    try {
      await mongoose.connection.close();
      console.log("MongoDB connection closed");
      process.exit(0);
    } catch (err) {
      console.error("Error closing MongoDB connection", err);
      process.exit(1);
    }
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
