require("dotenv").config();
const app = require("./app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`TaskForge API running on port ${PORT} [${process.env.NODE_ENV || "development"}]`);
    console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
  });

  process.on("unhandledRejection", (err) => {
    console.error(`Unhandled rejection: ${err.message}`);
    server.close(() => process.exit(1));
  });
};

startServer();
