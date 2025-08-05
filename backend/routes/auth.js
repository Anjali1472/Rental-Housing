"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const User_1 = __importDefault(require("../models/User"));
const router = express_1.default.Router();
// ==========================
// ✅ Register Route
// ==========================
router.post("/register", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { fullName, email, password, phone, city } = req.body;
    try {
        const existingUser = yield User_1.default.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ msg: "Email already exists" });
        }
        const hashedPassword = yield bcrypt_1.default.hash(password, 10);
        const newUser = new User_1.default({
            fullName,
            email: email.toLowerCase(),
            password: hashedPassword,
            phone,
            city,
        });
        yield newUser.save();
        res.status(201).json({ msg: "User registered successfully" });
    }
    catch (error) {
        console.error("❌ Registration error:", error);
        res.status(500).json({ msg: "Server error during registration" });
    }
}));
// ==========================
// ✅ Login Route
// ==========================
router.post("/login", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    // 🐛 Debug logs
    console.log("📨 Login attempt email:", email);
    console.log("📨 Login attempt password:", password);
    try {
        // Log all users to see what exists in DB
        const allUsers = yield User_1.default.find({});
        console.log("👥 All users in DB:", allUsers);
        // Find user by lowercased email
        const user = yield User_1.default.findOne({ email: email.toLowerCase() });
        console.log("🔍 Matched user in DB:", user);
        if (!user) {
            return res.status(401).json({ msg: "Invalid email or password (user not found)" });
        }
        const isMatch = yield bcrypt_1.default.compare(password, user.password);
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
    }
    catch (error) {
        console.error("❌ Login error:", error);
        res.status(500).json({ msg: "Server error during login" });
    }
}));
exports.default = router;
