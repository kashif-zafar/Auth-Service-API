import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Express Configuration
const app = express();
app.use(express.json({ limit: "16kb" })); // Enable using json
app.use(express.urlencoded({ extended: true, limit: "16kb" })); // Enable using data in URL
app.use(express.static("public")); // Enable fetching static imaes from specified folder

app.use(cookieParser());
// CORS Configuration
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }),
);

import healthCheckRouter from "./routes/healthcheck.routes.js";
import authRouter from "./routes/auth.routes.js";
import projectRouter from "./routes/project.routes.js";

app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);

app.get("/", (req, res) => {
  res.send("Welcome to Backend Project");
});

export default app;
