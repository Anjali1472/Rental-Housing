// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import authRoutes from "./routes/auth";
// import dotenv from "dotenv";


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


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import path from "path";

// Load environment variables
dotenv.config();

const app = express();
const PORT: number = parseInt(process.env.PORT || "5000");
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/rental";

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Example route
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
  });

// Start server on 0.0.0.0 to allow access via public IP
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
  console.log(
    `🌐 Server available at: http://${process.env.HOST_PUBLIC_IP || "your-server-ip"}:${PORT}`
  );
});
