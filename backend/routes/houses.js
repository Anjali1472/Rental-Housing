"use strict";
// import express, { Request, Response } from "express";
// import House from "../models/House";
// import { Router } from "express";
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
// const router = express.Router();
// /**
//  * @route   GET /api/houses
//  * @desc    Fetch all houses
//  * @access  Public
//  */
// router.get("/", async (req: Request, res: Response) => {
//   try {
//     const houses = await House.find();
//     res.status(200).json(houses);
//   } catch (error) {
//     console.error("❌ Failed to fetch houses:", error);
//     res.status(500).json({ message: "Server error while fetching houses" });
//   }
// });
// /**
//  * @route   POST /api/houses/book/:id
//  * @desc    Book a specific house
//  * @access  Public
//  */
// router.post("/book/:id", async (req: Request, res: Response) => {
//   const houseId = req.params.id;
//   const { fullName, email, phone } = req.body;
//   try {
//     const house = await House.findById(houseId);
//     if (!house) {
//       return res.status(404).json({ message: "House not found" });
//     }
//     if (house.isBooked) {
//       return res.status(400).json({ message: "House already booked" });
//     }
//     // Update booking info
//     house.isBooked = true;
//     house.bookedBy = {
//       fullName,
//       email,
//       phone,
//     };
//     await house.save();
//     res.status(200).json({ message: "✅ Booking successful", house });
//   } catch (error) {
//     console.error("❌ Booking error:", error);
//     res.status(500).json({ message: "Server error while booking" });
//   }
// });
// export default router;
const express_1 = __importDefault(require("express"));
const House_1 = __importDefault(require("../models/House"));
const router = express_1.default.Router();
// 🔹 Route 1: Get all houses
router.get("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("📥 GET /api/houses triggered"); // <--- Add this line
    try {
        const houses = yield House_1.default.find();
        res.json(houses);
    }
    catch (err) {
        res.status(500).json({ msg: "Server error while fetching houses" });
    }
}));
// 🔹 Route 2: Book a house by ID
router.put("/book/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const houseId = req.params.id;
    const { fullName, email, phone } = req.body;
    // Basic validation
    if (!fullName || !email || !phone) {
        return res.status(400).json({ msg: "All fields are required" });
    }
    try {
        const house = yield House_1.default.findById(houseId);
        if (!house) {
            return res.status(404).json({ msg: "House not found" });
        }
        if (house.bookedBy) {
            return res.status(400).json({ msg: "House is already booked" });
        }
        // Update booking info
        house.bookedBy = { fullName, email, phone };
        yield house.save();
        res.status(200).json({ msg: "🎉 House booked successfully!" });
    }
    catch (err) {
        console.error("Booking error:", err);
        res.status(500).json({ msg: "Server error during booking" });
    }
}));
// 🔹 Route 3: Seed dummy houses into MongoDB (One-time use)
router.post("/seed", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield House_1.default.insertMany([
            {
                title: "Luxury Flat in Pune",
                location: "Pune",
                price: "₹25,000/month",
                contact: "9876543210",
                image: "https://source.unsplash.com/featured/?apartment,pune"
            },
            {
                title: "Affordable Room in Nagpur",
                location: "Nagpur",
                price: "₹8,000/month",
                contact: "9123456789",
                image: "https://source.unsplash.com/featured/?room,nagpur"
            },
            {
                title: "2BHK in Mumbai",
                location: "Mumbai",
                price: "₹40,000/month",
                contact: "9988776655",
                image: "https://source.unsplash.com/featured/?house,mumbai"
            }
        ]);
        res.send("✅ Houses inserted successfully.");
    }
    catch (err) {
        console.error("Insert Error:", err);
        res.status(500).send("Error inserting houses");
    }
}));
exports.default = router;
