import mongoose from "mongoose";

const interestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  message: { type: String },
  houseId: { type: String, required: true },
}, { timestamps: true });

const InterestRequest = mongoose.model("InterestRequest", interestSchema);
export default InterestRequest;
