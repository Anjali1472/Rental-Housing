import React from "react";
import { Link } from "react-router-dom";

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#1e293b] text-gray-100 font-sans">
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
          <Link to="/" className="text-gray-200 hover:text-yellow-400">Home</Link>
          <Link to="/houses" className="text-gray-200 hover:text-yellow-400">Houses</Link>
          <Link to="/login" className="text-gray-200 hover:text-yellow-400">Login</Link>
          <Link to="/register" className="text-gray-200 hover:text-yellow-400">Register</Link>
        </div>
      </nav>

      {/* Privacy Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-[#1e293b] bg-opacity-90 border border-[#334155] rounded-2xl shadow-lg p-10">
          <h1 className="text-4xl font-extrabold text-left text-yellow-400 mb-8">
            🔐 Privacy Policy
          </h1>

          <section className="space-y-6 text-gray-300 leading-relaxed text-[1.05rem]">
            <p>
              At <span className="text-yellow-300 font-semibold">RentEase</span>, we are committed to protecting your personal information and your right to privacy.
            </p>

            <div>
              <h2 className="text-yellow-300 font-semibold text-xl mb-2">1. What We Collect</h2>
              <p>We may collect data such as name, contact info, preferences, and location to help personalize your experience.</p>
            </div>

            <div>
              <h2 className="text-yellow-300 font-semibold text-xl mb-2">2. How We Use It</h2>
              <p>Your data helps us match you with suitable properties, provide service updates, and keep your account secure.</p>
            </div>

            <div>
              <h2 className="text-yellow-300 font-semibold text-xl mb-2">3. Security</h2>
              <p>We use modern encryption, firewalls, and secure databases to safeguard your information 24/7.</p>
            </div>

            <div>
              <h2 className="text-yellow-300 font-semibold text-xl mb-2">4. Contact</h2>
              <p>For any privacy concerns, email us at <span className="text-blue-300 font-medium">privacy@rentease.com</span>.</p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#0f172a]/90 to-[#1e293b]/90 text-gray-300 text-sm py-6 border-t border-gray-600 shadow-inner backdrop-blur">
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

export default Privacy;
