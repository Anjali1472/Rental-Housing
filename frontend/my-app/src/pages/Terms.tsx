import React from "react";
import { Link } from "react-router-dom";

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-gray-200 font-sans">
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
          <Link to="/" className="text-gray-200 hover:text-yellow-400 transition duration-200">Home</Link>
          <Link to="/houses" className="text-gray-200 hover:text-yellow-400 transition duration-200">Houses</Link>
          <Link to="/login" className="text-gray-200 hover:text-yellow-400 transition duration-200">Login</Link>
          <Link to="/register" className="text-gray-200 hover:text-yellow-400 transition duration-200">Register</Link>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-extrabold text-yellow-400 mb-8 text-left">
          Terms & Conditions
        </h2>
        <section className="space-y-6 text-lg leading-relaxed">
          <p>
            Welcome to <strong>RentEase</strong>. These terms and conditions outline the rules and regulations for the use of our platform.
          </p>
          <p>
            By accessing this website, we assume you accept these terms and conditions. Do not continue to use RentEase if you do not agree to all of the terms and conditions stated here.
          </p>
          <ul className="list-disc list-inside space-y-3">
            <li>You must be at least 18 years old to register or book a house.</li>
            <li>All house listings are subject to availability and verification.</li>
            <li>Personal information will be handled as per our <Link to="/privacy" className="text-yellow-300 underline">Privacy Policy</Link>.</li>
            <li>We are not responsible for disputes between landlords and tenants.</li>
            <li>RentEase holds the right to modify or terminate accounts that violate our terms.</li>
          </ul>
          <p>
            We aim to offer a smooth, scam-free experience for renters and landlords alike.
            By using RentEase, you agree to abide by the community rules and act respectfully with all users.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#0f172a]/90 to-[#1e293b]/90 text-gray-300 text-sm py-6 border-t border-gray-600 shadow-inner backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-medium">
            © {new Date().getFullYear()} RentEase. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-yellow-400 transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-yellow-400 transition">Terms of Use</Link>
            <Link to="/contact" className="hover:text-yellow-400 transition">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Terms;
