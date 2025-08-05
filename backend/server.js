"use strict";
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import authRoutes from "./routes/auth";
// import dotenv from "dotenv";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// dotenv.config();
// const app = express();
// const PORT = 5000;
// // ✅ Middleware
// app.use(cors()); // Enable CORS for all origins
// app.use(express.json());
// // ✅ Routes
// app.use("/api", authRoutes);
// // ✅ MongoDB Connection
// mongoose.connect("mongodb+srv://manisha:Mani%400101@houserentdb.vpp8h27.mongodb.net/HouseRentDB?retryWrites=true&w=majority")
//   .then(() => {
//     console.log("✅ Connected to MongoDB");
//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${PORT}`);
//     });
//   })
//   .catch((error) => {
//     console.error("❌ MongoDB connection error:", error);
//   });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
// import houseRoutes from "./routes/houses";
const auth_1 = __importDefault(require("./routes/auth"));
const interest_1 = __importDefault(require("./routes/interest"));
const contact_1 = __importDefault(require("./routes/contact"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = 5000;
// ✅ Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// ✅ 🔍 Log all incoming requests (add here!)
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});
app.get("/test", (req, res) => {
    res.send("Server is working");
});
// ✅ Routes
// app.use("/api/houses", houseRoutes);
app.use("/api", contact_1.default);
app.use("/api", auth_1.default);
app.use("/api", interest_1.default);
// ✅ MongoDB Connection
mongoose_1.default
    .connect("mongodb+srv://manisha:Mani%400101@houserentdb.vpp8h27.mongodb.net/HouseRentDB?retryWrites=true&w=majority")
    .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
})
    .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
});
