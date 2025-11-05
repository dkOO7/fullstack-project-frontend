import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const featureCards = [
    {
      title: "Live Market Playground",
      desc: "Trade virtually in real-time markets. Feel the thrill, learn from every move — no risk, all experience!",
      icon: "📈",
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "AI-Powered Portfolio Coach",
      desc: "Get AI feedback on your trades, portfolio diversification, and decision patterns.",
      icon: "🤖",
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Global Leaderboards",
      desc: "Compete with traders worldwide. See where you stand among thousands of simulation pros!",
      icon: "🏆",
      color: "from-yellow-400 to-orange-500",
    },
    {
      title: "Learn by Doing",
      desc: "Access interactive lessons while trading — turn every trade into a teaching moment.",
      icon: "📚",
      color: "from-emerald-400 to-green-500",
    },
  ];

  return (
    <div
      className={`flex flex-col min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-b from-gray-900/90 via-black/90 to-gray-950/90 text-white"
          : "bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-900"
      }`}
    >
      {/* Navbar */}
      <nav
        className={`flex justify-between items-center p-6 sticky top-0 z-50 backdrop-blur-lg border-b ${
          darkMode
            ? "border-gray-800 bg-gray-900/50"
            : "border-gray-300 bg-white/70 shadow-sm"
        }`}
      >
        <h1
          className={`text-3xl font-extrabold ${
            darkMode ? "text-indigo-400" : "text-indigo-600"
          }`}
        >
          TradeSmart
        </h1>

        <div className="flex items-center space-x-6 text-lg">
          <Link
            to="/auth"
            className={`px-4 py-2 rounded-md transition-all font-medium ${
              darkMode
                ? "text-gray-300 hover:text-indigo-400"
                : "text-gray-700 hover:text-indigo-600"
            }`}
          >
            Login
          </Link>
          <Link
            to="/auth"
            className={`px-5 py-2 rounded-lg font-semibold transition-all ${
              darkMode
                ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
            }`}
          >
            Register
          </Link>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`ml-4 px-3 py-2 rounded-full transition-all ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700 text-yellow-300"
                : "bg-gray-200 hover:bg-gray-300 text-gray-800"
            }`}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
<section
  className={`relative flex flex-col justify-center items-center text-center px-6 py-28 overflow-hidden transition-all duration-500 ${
    darkMode
      ? "bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white"
      : "bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-900"
  }`}
>
  {/* Subtle Background Image Overlay */}
  <div
    className={`absolute inset-0 bg-[url('https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center ${
      darkMode ? "opacity-20" : "opacity-40"
    }`}
  ></div>

  <div
    className={`absolute inset-0 ${
      darkMode
        ? "bg-gradient-to-b from-black/70 via-black/50 to-black/80 backdrop-blur-sm"
        : "bg-gradient-to-b from-white/80 via-gray-100/70 to-white/90 backdrop-blur-sm"
    }`}
  ></div>

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="relative z-10 max-w-4xl"
  >
    <h1
      className={`text-5xl md:text-7xl font-extrabold leading-tight mb-6 ${
        darkMode
          ? "text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
          : "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
      }`}
    >
      Master the Art of <span className="text-indigo-500">Trading Simulation</span>
    </h1>

    <p
      className={`max-w-2xl mx-auto mb-10 text-lg leading-relaxed ${
        darkMode ? "text-gray-300" : "text-gray-600"
      }`}
    >
      Learn to analyze markets, build strategies, and test them in real-time — all in a
      safe, interactive, and risk-free virtual trading environment.
    </p>

    <div className="flex flex-wrap justify-center gap-5">
      <Link
        to="/auth"
        className={`px-8 py-3 rounded-xl font-semibold shadow-md transition-transform hover:scale-105 ${
          darkMode
            ? "bg-indigo-600 hover:bg-indigo-700 text-white"
            : "bg-indigo-500 hover:bg-indigo-600 text-white"
        }`}
      >
        Start Trading
      </Link>

      <Link
        to="/auth"
        className={`px-8 py-3 rounded-xl font-semibold border transition-all backdrop-blur-sm ${
          darkMode
            ? "border-indigo-400 text-indigo-300 hover:bg-indigo-500 hover:text-white"
            : "border-indigo-500 text-indigo-600 hover:bg-indigo-500 hover:text-white"
        }`}
      >
        Learn More
      </Link>
    </div>
  </motion.div>

  {/* Floating Tagline */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 0.5, y: 0 }}
    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
    className="absolute bottom-10 text-sm font-medium tracking-wide"
  >
    <p
      className={`${
        darkMode ? "text-indigo-300/80" : "text-indigo-700/70"
      }`}
    >
      Simulate • Learn • Trade • Repeat
    </p>
  </motion.div>
</section>

      {/* 🎨  Why Choose Us Section */}
      <section className="relative py-32 overflow-hidden">
        {/* background gradient blobs */}
        <div className="absolute -top-40 -left-20 w-72 h-72 bg-indigo-500/30 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

        <h3 className="text-5xl font-bold text-center mb-20">
          Why Choose <span className="text-indigo-500">TradeSmart?</span>
        </h3>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 px-10 md:px-20">
          {featureCards.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`p-8 rounded-2xl shadow-lg backdrop-blur-md border transform transition-all hover:-translate-y-2 hover:shadow-2xl ${
                darkMode
                  ? "bg-gray-800/60 border-gray-700 hover:border-indigo-500/50"
                  : "bg-white border-gray-200 hover:border-indigo-300"
              } ${
                i % 2 === 0
                  ? "rotate-1 hover:rotate-0"
                  : "-rotate-1 hover:rotate-0"
              }`}
            >
              <div
                className={`w-14 h-14 mb-5 rounded-xl bg-gradient-to-r ${f.color} flex items-center justify-center text-3xl`}
              >
                {f.icon}
              </div>
              <h4 className="text-2xl font-bold mb-3">{f.title}</h4>
              <p
                className={`text-base ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🚀 Creative CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className={`relative py-28 text-center ${
          darkMode
            ? "bg-gradient-to-r from-indigo-700/20 to-purple-700/20 border-t border-indigo-500/20"
            : "bg-gradient-to-r from-indigo-50 to-blue-100 border-t border-indigo-200"
        }`}
      >
        {/* floating gradient blob */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <motion.h3
          className="text-5xl font-extrabold relative z-10 mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Join <span className="text-indigo-500">Thousands</span> of Learners 🚀
        </motion.h3>
        <p
          className={`text-lg mb-10 relative z-10 max-w-2xl mx-auto ${
            darkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Whether you're a beginner or a pro, TradeSmart lets you experience market dynamics
          and sharpen your instincts — in a fun, competitive, and safe environment.
        </p>

        <Link
          to="/auth"
          className="relative z-10 inline-block px-10 py-4 rounded-xl font-semibold text-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl hover:scale-105 transition-transform"
        >
          Start Learning & Trading
        </Link>
      </motion.section>

      {/* Footer */}
      <footer
        className={`text-center py-8 text-sm border-t ${
          darkMode ? "border-gray-800 text-gray-500" : "border-gray-300 text-gray-600"
        }`}
      >
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-indigo-500">TradeSmart</span>. All rights
        reserved.
      </footer>
    </div>
  );
}
