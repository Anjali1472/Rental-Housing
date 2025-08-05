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
// routes/contact.ts
const express_1 = __importDefault(require("express"));
const Contact_1 = __importDefault(require("../models/Contact"));
const router = express_1.default.Router();
router.post("/contact", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("Incoming contact form:", req.body); // Logs the request body
    res.send("Received"); // Sends a basic respon
    try {
        const { name, email, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({ msg: "All fields are required." });
        }
        const newContact = new Contact_1.default({ name, email, message });
        yield newContact.save();
        res.status(201).json({ msg: "Contact saved successfully." });
    }
    catch (error) {
        console.error("Error saving contact:", error);
        res.status(500).json({ msg: "Server error" });
    }
}));
exports.default = router;
