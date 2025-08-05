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
const InterestRequest_1 = __importDefault(require("../models/InterestRequest"));
const router = express_1.default.Router();
router.post("/availability-request", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, phone, message, houseId } = req.body;
    console.log("📥 Request received at /availability-request");
    console.log("📦 Data received:", { name, phone, message, houseId });
    if (!name || !phone || !houseId) {
        console.log("❌ Missing fields");
        return res.status(400).json({ error: "Missing required fields" });
    }
    try {
        const interest = new InterestRequest_1.default({ name, phone, message, houseId });
        yield interest.save();
        console.log("✅ Saved successfully to MongoDB");
        res.status(201).json({ message: "Interest submitted successfully" });
    }
    catch (error) {
        console.error("❌ MongoDB Save Error:", error);
        res.status(500).json({ error: "Server error" });
    }
}));
exports.default = router;
