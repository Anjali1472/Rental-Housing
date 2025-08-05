import React, { useState } from "react";
import { houseList } from "../data/houseList";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { HiHomeModern } from "react-icons/hi2";
import { isLoggedIn } from "../utils/auth";

export const Houses: React.FC = () => {
  const [popupMessage, setPopupMessage] = useState("");

  const handleAvailabilityClick = () => {
  if (!isLoggedIn()) {
    window.scrollTo({ top: 0, behavior: "smooth" }); // 👈 Smooth scroll to toast
    setPopupMessage("⚠️ Please log in to check availability.");
    setTimeout(() => setPopupMessage(""), 4000);
  } else {
    alert("✅ House is available!");
  }
};


  return (
    <div className="min-h-screen px-6 py-10 md:px-14 bg-gradient-to-br from-[#1f1f1f] via-[#2c2c2c] to-[#1a1a1a] font-sans text-white">

      {/* Popup Message */}
      {popupMessage && (
        <div className="mb-6 text-center text-yellow-400 bg-yellow-900/30 px-4 py-2 rounded shadow-md">
          {popupMessage}
        </div>
      )}

      {/* 💎 Fancy Heading */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3">
          <HiHomeModern className="text-pink-400 text-5xl drop-shadow-lg" />
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-transparent bg-clip-text tracking-wide drop-shadow-md">
            Available Rental Houses
          </h2>
        </div>
        <p className="mt-2 text-gray-300 text-sm md:text-base italic">
          Verified listings. No brokers. Just your next dream space. 💫
        </p>
      </div>

      {/* 💠 House Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {houseList.map((house) => (
          <div
            key={house.id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden border border-white/10 transition-transform transform hover:scale-105 hover:shadow-2xl duration-300"
          >
            <div className="relative">
              <img
                src={house.image}
                alt={house.title}
                className="w-full h-56 object-cover rounded-t-2xl"
              />
            </div>
            <div className="p-5">
              <h3 className="text-2xl font-semibold text-white mb-2">
                {house.title}
              </h3>
              <div className="flex items-center gap-2 text-gray-300 text-sm mb-1">
                <FaMapMarkerAlt className="text-yellow-400" />
                <span>{house.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 text-sm">
                <FaPhoneAlt className="text-blue-400" />
                <span>{house.contact}</span>
              </div>
              <div className="mt-4 flex items-center">
                <span className="bg-white/10 text-white px-4 py-1 text-sm rounded-full font-semibold shadow-sm">
                  {house.price}
                </span>
                <button
                  onClick={handleAvailabilityClick}
                  className="ml-auto bg-[#2f2f2f] hover:bg-[#3c3c3c] text-white text-sm px-4 py-1 rounded-md transition duration-200 shadow"
                >
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Houses;
