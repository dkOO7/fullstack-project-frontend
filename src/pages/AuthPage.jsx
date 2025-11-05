import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation hook
import { registerUser, loginUser } from "../services/apiservices";

const LockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);
const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);
const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

const AuthForm = ({ isRegister = false, onSubmit, isLoading }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ username, email, password });
  };

  return (
    <motion.form
      key={isRegister ? "register" : "login"}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="relative">
        <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full bg-gray-800/50 border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          required
        />
      </div>

      {isRegister && (
        <div className="relative">
          <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
            required
          />
        </div>
      )}

      <div className="relative">
        <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-gray-800/50 border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading
          ? "Processing..."
          : isRegister
          ? "Create Account"
          : "Login"}
      </button>
    </motion.form>
  );
};

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    setIsLoading(true);
    setError("");
    try {
      const response = await loginUser(credentials);
      const token = response.data.jwt;
      localStorage.setItem("jwt", token);

      navigate("/home"); // ✅ Redirect to home page
    } catch (err) {
      setError("Invalid username or password.");
      console.error("Login failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (details) => {
    setIsLoading(true);
    setError("");
    try {
      await registerUser(details);
      alert("Registration successful! Please login.");
      setIsRegister(false);
    } catch (err) {
      setError("Registration failed. Please try again.");
      console.error("Registration failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-600/20 rounded-full filter blur-3xl animate-pulse"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8 space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold">
              {isRegister ? "Create Your Account" : "Welcome Back"}
            </h1>
            <p className="text-gray-400">
              {isRegister
                ? "Join to start your trading journey."
                : "Login to access your portfolio."}
            </p>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 text-center p-3 rounded-lg">
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            <AuthForm
              key={isRegister ? "register" : "login"}
              isRegister={isRegister}
              onSubmit={isRegister ? handleRegister : handleLogin}
              isLoading={isLoading}
            />
          </AnimatePresence>

          <div className="text-center text-gray-400">
            <p>
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}
              <button
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError("");
                }}
                className="font-semibold text-cyan-400 hover:text-cyan-300 ml-2 transition"
              >
                {isRegister ? "Login" : "Register"}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
