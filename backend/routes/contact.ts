// routes/contact.ts
import express from "express";
import Contact from "../models/Contact";

const router = express.Router();

router.post("/contact", async (req, res) => {
    console.log("Incoming contact form:", req.body);  // Logs the request body
  res.send("Received"); // Sends a basic respon
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ msg: "All fields are required." });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(201).json({ msg: "Contact saved successfully." });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;
