import express from "express";
import Lead from "../models/Lead";

const router = express.Router();

// GET all leads
router.get("/", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

// ADD new lead
router.post("/", async (req, res) => {
  const newLead = new Lead(req.body);

  const savedLead = await newLead.save();

  res.json(savedLead);
});

export default router;