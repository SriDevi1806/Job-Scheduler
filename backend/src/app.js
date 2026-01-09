import express from "express";
import cors from "cors";
import jobRoutes from "./routes/jobs.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/jobs", jobRoutes);

export default app;   // 👈 MUST EXIST
