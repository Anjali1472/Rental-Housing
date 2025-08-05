import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/User";

const router = express.Router();

// ==========================
// ✅ Register Route
// ==========================
router.post("/register", async (req: Request, res: Response) => {
  const { fullName, email, password, phone, city } = req.body;

  try {
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email: email.toLowerCase(),
      password: hashedPassword,
      phone,
      city,
    });

    await newUser.save();

    res.status(201).json({ msg: "User registered successfully" });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(500).json({ msg: "Server error during registration" });
  }
});

// ==========================
// ✅ Login Route
// ==========================
router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // 🐛 Debug logs
  console.log("📨 Login attempt email:", email);
  console.log("📨 Login attempt password:", password);

  try {
    // Log all users to see what exists in DB
    const allUsers = await User.find({});
    console.log("👥 All users in DB:", allUsers);

    // Find user by lowercased email
    const user = await User.findOne({ email: email.toLowerCase() });
    console.log("🔍 Matched user in DB:", user);

    if (!user) {
      return res.status(401).json({ msg: "Invalid email or password (user not found)" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("🔐 Password match result:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ msg: "Invalid email or password (wrong password)" });
    }

    res.status(200).json({
      msg: "Login successful",
      user: {
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        city: user.city,
      },
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ msg: "Server error during login" });
  }
});

export default router;
