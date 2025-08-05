import React, { useState } from "react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData), // { name, email, message }
    });

    if (res.ok) {
      alert("✅ Message sent successfully.");
      setFormData({ name: "", email: "", message: "" });
    } else {
      alert("❌ Failed to send. Try again.");
    }
  }catch (err) {
  console.error("Error submitting contact form:", err);
  alert("❌ Something went wrong.");
}

};

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4 py-16 font-sans"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden">
        {/* Left: Form Section */}
        <div className="w-full md:w-2/3 p-10">
          <h2 className="text-3xl font-bold text-white mb-8">📬 Contact Us</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}

            <input
              type="email"
              name="email"
              placeholder="Enter a valid email address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}

            <textarea
              name="message"
              placeholder="Enter your message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            {errors.message && <p className="text-red-400 text-sm">{errors.message}</p>}

            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 transition text-black font-semibold px-6 py-3 rounded-lg shadow-md"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right: Info Section */}
        <div className="w-full md:w-1/3 bg-[#1e293b]/90 text-white p-10 space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">📞 Call Us</h3>
            <p className="text-sm text-gray-200">+91 98765 43210</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">📍 Location</h3>
            <p className="text-sm text-gray-200">
              4th Floor, TechZone Tower, Pune, Maharashtra 411001
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">📧 Email</h3>
            <p className="text-sm text-gray-200">support@rentease.com</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">🕒 Office Hours</h3>
            <p className="text-sm text-gray-200">Mon – Fri, 9:00 AM – 6:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
