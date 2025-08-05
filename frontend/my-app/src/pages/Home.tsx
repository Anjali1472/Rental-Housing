import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat font-sans text-gray-900"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(20, 20, 20, 0.4), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      {/* Navbar */}
      <nav className="flex justify-between items-center bg-gradient-to-r from-[#1e293b]/80 to-[#0f172a]/80 shadow-xl px-10 py-4 sticky top-0 z-50 backdrop-blur-md border-b border-gray-600 rounded-b-2xl">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1946/1946433.png"
            alt="home-icon"
            className="w-10 h-10 drop-shadow-md"
          />
          <h1 className="text-3xl font-bold text-white tracking-tight drop-shadow-sm">
            RentEase
          </h1>
        </div>
        <div className="flex gap-10 text-base font-medium">
          <Link
            to="/"
            className="text-gray-200 hover:text-yellow-400 transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/houses"
            className="text-gray-200 hover:text-yellow-400 transition duration-200"
          >
            Houses
          </Link>
          <Link
            to="/login"
            className="text-gray-200 hover:text-yellow-400 transition duration-200"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="text-gray-200 hover:text-yellow-400 transition duration-200"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col justify-center items-center text-center px-6 py-28 md:py-40">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-2xl leading-tight mb-6">
          Your Next Rental Starts Here
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed mb-8">
          Say goodbye to brokers and scams.{" "}
          <strong className="text-yellow-300">RentEase</strong> helps you
          discover verified listings, connect directly with landlords, and rent
          with confidence.
        </p>
        <Link to="/houses">
          <button className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white px-8 py-3 text-base rounded-full shadow-xl hover:scale-105 hover:brightness-110 transition-all duration-300 border border-white/30 backdrop-blur-md">
            🔍 Explore Houses
          </button>
        </Link>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#0f172a]/90 to-[#1e293b]/90 text-gray-300 text-sm py-6 border-t border-gray-600 mt-20 shadow-inner backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-medium">
            © {new Date().getFullYear()} RentEase. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-yellow-400 transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-yellow-400 transition">
              Terms of Use
            </Link>
            <Link to="/contact" className="hover:text-yellow-400 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
