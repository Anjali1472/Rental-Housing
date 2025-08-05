"use strict";
// import express from "express";
// import House from "../models/House";
// const router = express.Router();
// // Get all houses
// router.get("/", async (req, res) => {
//   try {
//     const houses = await House.find();
//     res.json(houses);
//   } catch (error) {
//     res.status(500).json({ error: "Server error" });
//   }
// });
// // Book a house
// router.post("/book/:id", async (req, res) => {
//   try {
//     const house = await House.findById(req.params.id);
//     if (!house) return res.status(404).json({ error: "House not found" });
//     house.isBooked = true;
//     await house.save();
//     res.json({ message: "House booked successfully", house });
//   } catch (error) {
//     res.status(500).json({ error: "Server error" });
//   }
// });
// export default router;
