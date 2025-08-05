


// import mongoose from "mongoose";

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
import mongoose from "mongoose";

const houseSchema = new mongoose.Schema({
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

const House = mongoose.model("House", houseSchema);

export default House;
