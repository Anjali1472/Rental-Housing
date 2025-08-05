import express from "express";
import InterestRequest from "../models/InterestRequest";

const router = express.Router();

router.post("/availability-request", async (req, res) => {
  const { name, phone, message, houseId } = req.body;
  console.log("📥 Request received at /availability-request");
  console.log("📦 Data received:", { name, phone, message, houseId });

  if (!name || !phone || !houseId) {
    console.log("❌ Missing fields");
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const interest = new InterestRequest({ name, phone, message, houseId });
    await interest.save();
    console.log("✅ Saved successfully to MongoDB");
    res.status(201).json({ message: "Interest submitted successfully" });
  } catch (error) {
    console.error("❌ MongoDB Save Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});


export default router;
