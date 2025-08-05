"use strict";
// import mongoose from "mongoose";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const houseSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   location: { type: String, required: true },
//   price: { type: String, required: true },
//   contact: { type: String, required: true },
//   image: { type: String, required: true },
//   isBooked: { type: Boolean, default: false },
//   bookedBy: {
//     fullName: { type: String, default: "" },
//     email: { type: String, default: "" },
//     phone: { type: String, default: "" },
//   },
// });
// const House = mongoose.model("House", houseSchema);
// export default House;
const mongoose_1 = __importDefault(require("mongoose"));
const houseSchema = new mongoose_1.default.Schema({
    title: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: String, required: true },
    contact: { type: String, required: true },
    image: { type: String, required: true },
    isBooked: { type: Boolean, default: false },
    bookedBy: {
        fullName: String,
        email: String,
        phone: String
    }
});
const House = mongoose_1.default.model("House", houseSchema);
exports.default = House;
