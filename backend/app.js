const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./src/docs/swagger");
const authRoutes = require("./src/routes/authRoutes");
const taskRoutes = require("./src/routes/taskRoutes");
const { notFound, errorHandler } = require("./src/middleware/errorHandler");

const app = express();

// --- Security & core middleware ---
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : "*",
    credentials: true,
  }),
);
app.use(express.json({ limit: "10kb" }));
app.use(mongoSanitize());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Rate limit auth routes to slow brute-force attempts
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many attempts. Try again later." },
});
app.use("/api/v1/auth", authLimiter);

// --- API docs ---
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- Health check ---
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({ success: true, message: "TaskForge API is running." });
});

// --- Routes (versioned) ---
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// --- Error handling ---
app.use(notFound);
app.use(errorHandler);

module.exports = app;
