"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const interestSchema = new mongoose_1.default.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String },
    houseId: { type: String, required: true },
}, { timestamps: true });
const InterestRequest = mongoose_1.default.model("InterestRequest", interestSchema);
exports.default = InterestRequest;
