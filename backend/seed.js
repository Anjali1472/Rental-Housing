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
const mongoose_1 = __importDefault(require("mongoose"));
const House_1 = __importDefault(require("./models/House")); // ✅ Adjust path if needed
const mongoUri = "mongodb+srv://manisha:Mani%400101@houserentdb.vpp8h27.mongodb.net/HouseRentDB?retryWrites=true&w=majority";
mongoose_1.default
    .connect(mongoUri)
    .then(() => __awaiter(void 0, void 0, void 0, function* () {
    console.log("✅ Connected to MongoDB");
    yield House_1.default.deleteMany(); // 🗑️ Clears old data
    console.log("🗑️ Cleared old houses");
    yield House_1.default.insertMany([
        {
            title: "Cozy Apartment in Pune",
            location: "Pune",
            price: "₹15,000/month",
            contact: "9876543210",
            image: "https://images.unsplash.com/photo-1505691723518-36a3d332d57d?auto=format&fit=crop&w=800&q=80",
            isBooked: false,
            bookedBy: null,
        },
        {
            title: "Spacious Villa in Mumbai",
            location: "Mumbai",
            price: "₹45,000/month",
            contact: "9123456789",
            image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=800&q=80",
            isBooked: false,
            bookedBy: null,
        },
    ]);
    console.log("✅ House data seeded");
    mongoose_1.default.connection.close();
}))
    .catch((err) => {
    console.error("❌ Error seeding data:", err);
});
