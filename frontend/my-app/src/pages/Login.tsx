// src/pages/Login.tsx
import React, { useState } from "react";
import axios, { AxiosError } from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // const response = await axios.post("http://localhost:5000/api/login", {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/login`, {
        email,
        password,
      });
      
      setSuccess(response.data.msg || "Login successful");
      localStorage.setItem("loggedInUser", JSON.stringify(response.data.user));
      setError("");
      console.log("Logged in user:", response.data.user);
      navigate("/TenantDashboard");
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ msg?: string; error?: string }>;
      const message =
        axiosError.response?.data?.msg ||
        axiosError.response?.data?.error ||
        "Login failed. Please try again.";
      setError(message);
      setSuccess("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#0f172a] to-[#1e293b]">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3176/3176363.png"
            alt="Login icon"
            className="w-16 h-16 mb-2"
          />
          <h2 className="text-3xl font-extrabold text-yellow-400 drop-shadow-md">
            Tenant Login
          </h2>
        </div>

        {error && (
          <p className="text-red-400 text-center mb-4 font-medium">{error}</p>
        )}
        {success && (
          <p className="text-green-400 text-center mb-4 font-medium">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 text-white">
          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-gray-400 focus:outline-yellow-300 placeholder:text-gray-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-gray-400 focus:outline-yellow-300 placeholder:text-gray-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 rounded-lg transition-all duration-200 shadow-lg"
          >
            Login
          </button>
        </form>

        <div className="text-sm text-center text-white mt-6">
          New to RentEase?{" "}
          <Link
            to="/register"
            className="text-yellow-400 font-semibold underline underline-offset-4 hover:text-yellow-300"
          >
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
