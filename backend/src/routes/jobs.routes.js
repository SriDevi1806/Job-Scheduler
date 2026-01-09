import express from "express";
import axios from "axios";
import db from "../config/db.js";

const router = express.Router();

/* Create Job */
router.post("/", async (req, res) => {
  try {
    const { taskName, payload, priority } = req.body;

    const [result] = await db.execute(
      `INSERT INTO jobs (taskName, payload, priority, status)
       VALUES (?, ?, ?, 'pending')`,
      [taskName, JSON.stringify(payload), priority]
    );

    res.status(201).json({ jobId: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* List Jobs */
router.get("/", async (req, res) => {
  const [rows] = await db.execute("SELECT * FROM jobs");
  res.json(rows);
});

/* 🔥 Job Detail */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.execute(
      "SELECT * FROM jobs WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* Run Job */
router.post("/run-job/:id", async (req, res) => {
  const jobId = req.params.id;

  await db.execute(
    "UPDATE jobs SET status='running' WHERE id=?",
    [jobId]
  );

  setTimeout(async () => {
    await db.execute(
      "UPDATE jobs SET status='completed' WHERE id=?",
      [jobId]
    );

    const [[job]] = await db.execute(
      "SELECT * FROM jobs WHERE id=?",
      [jobId]
    );

    try {
      await axios.post(
        "https://webhook.site/d62aed2a-3dc4-4d2b-9f3e-dd8f120746a8",
        {
          jobId: job.id,
          taskName: job.taskName,
          priority: job.priority,
          payload: job.payload,
          completedAt: new Date().toISOString()
        }
      );
      console.log("Webhook sent successfully for job", job.id);
    } catch (e) {
      console.error("Webhook failed:", e.message); // <-- changed line
    }
  }, 3000);

  res.json({ message: "Job started" });
});

export default router;
