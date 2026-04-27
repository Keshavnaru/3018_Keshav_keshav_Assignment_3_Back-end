import express from "express";
import bodyParser from "body-parser";
import eventRoutes from "./api/v1/routes/eventRoutes";

const app = express();

app.use(bodyParser.json());

// Health check
app.get("/api/v1/health", (_, res) => {
  res.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});


app.use("/api/v1/events", eventRoutes);

export default app;