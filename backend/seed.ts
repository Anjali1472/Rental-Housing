import mongoose from "mongoose";
import House from "./models/House"; // ✅ Adjust path if needed

const mongoUri =
  "mongodb+srv://manisha:Mani%400101@houserentdb.vpp8h27.mongodb.net/HouseRentDB?retryWrites=true&w=majority";

mongoose
  .connect(mongoUri)
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    await House.deleteMany(); // 🗑️ Clears old data
    console.log("🗑️ Cleared old houses");

    await House.insertMany([
      {
        title: "Cozy Apartment in Pune",
        location: "Pune",
        price: "₹15,000/month",
        contact: "9876543210",
        image:
          "https://images.unsplash.com/photo-1505691723518-36a3d332d57d?auto=format&fit=crop&w=800&q=80",
        isBooked: false,
        bookedBy: null,
      },
      {
        title: "Spacious Villa in Mumbai",
        location: "Mumbai",
        price: "₹45,000/month",
        contact: "9123456789",
        image:
          "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=800&q=80",
        isBooked: false,
        bookedBy: null,
      },
    ]);

    console.log("✅ House data seeded");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error seeding data:", err);
  });
