import express from "express";
const router = express.Router();

router.get("/status", (req, res) => {
  res.json({ status: "Game API running" });
});

export default router;
