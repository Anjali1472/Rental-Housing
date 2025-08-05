import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios, { AxiosError } from "axios";

interface House {
  _id: string;
  title: string;
  location: string;
  price: string;
  contact: string;
  image: string;
  isBooked?: boolean;
}

const BookForm: React.FC = () => {
  const { houseId } = useParams<{ houseId: string }>();
  const [house, setHouse] = useState<House | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    // Fetch house details from backend
    const fetchHouse = async () => {
      try {
        // const res = await axios.get(`http://localhost:5000/api/houses/${houseId}`);
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/houses/${houseId}`);
        setHouse(res.data);
      } catch (err) {
        console.error("❌ Failed to load house:", err);
      }
    };

    fetchHouse();

    // Autofill user
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) {
      const { fullName, email, phone } = JSON.parse(savedUser);
      setFormData({ fullName, email, phone });
    }
  }, [houseId]);

  const validate = () => {
    let valid = true;
    const newErrors = { fullName: "", email: "", phone: "" };

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = "Invalid email format.";
      valid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
      valid = false;
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      // await axios.post(`http://localhost:5000/api/houses/book/${houseId}`, formData);
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/houses/book/${houseId}`, formData);
      setSuccessMessage("🎉 Booking confirmed successfully!");
    } catch (error) {
      const err = error as AxiosError<{ msg?: string }>;
      console.error("❌ Booking error:", err);
      alert(err.response?.data?.msg || "Booking failed. Please try again.");
    } finally {
      setFormData({ fullName: "", email: "", phone: "" });
      setErrors({ fullName: "", email: "", phone: "" });
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!house) return <div className="p-8">🏠 House not found or loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Book {house.title}</h2>

        {successMessage && (
          <div className="bg-green-100 text-green-800 p-3 mb-4 rounded text-center font-medium shadow">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="mb-4">
            <label className="block font-semibold mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full border px-3 py-2 rounded ${errors.fullName ? "border-red-500" : "border-gray-300"}`}
              placeholder="Enter your name"
            />
            {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full border px-3 py-2 rounded ${errors.email ? "border-red-500" : "border-gray-300"}`}
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block font-semibold mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full border px-3 py-2 rounded ${errors.phone ? "border-red-500" : "border-gray-300"}`}
              placeholder="Enter your phone number"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
