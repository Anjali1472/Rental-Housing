import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const IntrestForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { houseId } = location.state || {};

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
  });

  const validate = () => {
    const newErrors: { name: string; phone: string } = { name: "", phone: "" };
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone or Email is required.";
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }
    setErrors(newErrors);
    return !newErrors.name && !newErrors.phone;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch("http://localhost:5000/api/availability-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, houseId }),
      });

      if (res.ok) {
        toast.success("✅ Interest submitted successfully! Redirecting...");
        setTimeout(() => {
          navigate("/TenantDashboard");
        }, 3000);
      } else {
        toast.error("❌ Something went wrong.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("❌ Failed to submit your interest.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4 py-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
        draggable
        style={{ zIndex: 9999, position: "fixed" }} // Keeps toast floating
      />
      <form
        onSubmit={handleSubmit}
        className="bg-yellow-50 bg-opacity-90 p-8 rounded-2xl shadow-2xl w-full max-w-md backdrop-blur-md"
      >
        <h2 className="text-2xl font-extrabold text-center text-blue-800 mb-6">
          ✉️ Interested in this house?
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className={`w-full mb-2 px-4 py-3 border rounded-lg focus:outline-blue-400 ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-600 text-sm mb-3">{errors.name}</p>}

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className={`w-full mb-2 px-4 py-3 border rounded-lg focus:outline-blue-400 ${
            errors.phone ? "border-red-500" : "border-gray-300"
          }`}
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <p className="text-red-600 text-sm mb-3">{errors.phone}</p>}

        <textarea
          name="message"
          rows={4}
          placeholder="I'm interested in this house."
          className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-blue-400"
          value={formData.message}
          onChange={handleChange}
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => navigate("/TenantDashboard")}
            className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow"
          >
            Notify Owner
          </button>
        </div>
      </form>
    </div>
  );
};

export default IntrestForm;
