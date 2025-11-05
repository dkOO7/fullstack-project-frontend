import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
} from "chart.js";
import { LogOut, Wallet, TrendingUp, Sun, Moon, X, RefreshCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

export default function HomePage() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);
  const [wallet, setWallet] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [market, setMarket] = useState([]);
  const [loading, setLoading] = useState(true);

  // Trade modal states
  const [showModal, setShowModal] = useState(false);
  const [tradeType, setTradeType] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [quantity, setQuantity] = useState("");

  // New state for refresh tracking
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Redirect to login if no token
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) navigate("/auth");
  }, [navigate]);

  // Fetch portfolio + top stocks
  const fetchAll = async () => {
    try {
      setRefreshing(true);
      const token = localStorage.getItem("jwt");

      // Portfolio
      const portfolioRes = await axios.get("https://fullstack-project-backend-production.up.railway.app/api/portfolio", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWallet(portfolioRes.data);
      setHoldings(portfolioRes.data.holdings || []);

      // Top Stocks (Finnhub)
      const apiKey = import.meta.env.VITE_FINNHUB_KEY;
      const symbols = ["AAPL", "NVDA", "MSFT", "TSLA", "AMZN"];

      const responses = await Promise.all(
        symbols.map((sym) =>
          axios.get(`https://finnhub.io/api/v1/quote?symbol=${sym}&token=${apiKey}`)
        )
      );

      const mapped = responses.map((res, i) => {
        const c = Number(res.data?.c);
        const d = Number(res.data?.d);
        const pc = Number(res.data?.pc);
        const changePercent = pc ? (d / pc) * 100 : 0;
        return {
          symbol: symbols[i],
          name: {
            AAPL: "Apple Inc.",
            NVDA: "Nvidia Corp.",
            MSFT: "Microsoft Corp.",
            TSLA: "Tesla Inc.",
            AMZN: "Amazon.com Inc.",
          }[symbols[i]],
          price: Number.isFinite(c) ? c : 0,
          changePercent: Number.isFinite(changePercent) ? changePercent : 0,
        };
      });

      setMarket(mapped);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  // Fetch once + auto-refresh every 1 minute
  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 60_000); // 60 seconds
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/auth");
  };

  const openTradeModal = (type, stock) => {
    setTradeType(type);
    setSelectedStock(stock);
    setQuantity("");
    setShowModal(true);
  };

  const confirmTrade = async () => {
    if (!quantity || Number(quantity) <= 0) {
      alert("Please enter a valid quantity.");
      return;
    }

    const qty = Number(quantity);
    const stock = selectedStock;
    const totalCost = qty * stock.price;

    // BUY validation
    if (tradeType === "buy" && wallet.cashBalance < totalCost) {
      alert("❌ Insufficient balance to complete this purchase.");
      return;
    }

    // SELL validation
    if (tradeType === "sell") {
      const owned = holdings.find((h) => h.symbol === stock.symbol);
      if (!owned || owned.quantity < qty) {
        alert("❌ You don't have enough shares to sell.");
        return;
      }
    }

    try {
      const token = localStorage.getItem("jwt");
      await axios.post(
        `https://fullstack-project-backend-production.up.railway.app/api/trade/${tradeType}/${stock.symbol}?quantity=${qty}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(
        `✅ Successfully ${tradeType === "buy" ? "bought" : "sold"} ${qty} ${stock.symbol} shares!`
      );

      await fetchAll();
      setShowModal(false);
    } catch (err) {
      console.error("Trade failed:", err);
      alert(err.response?.data || "Trade failed. Try again.");
    }
  };

  const generateChartData = () => ({
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        data: Array.from({ length: 5 }, () => 100 + Math.random() * 20),
        borderColor: darkMode ? "#a3bffa" : "#4a5568",
        backgroundColor: darkMode ? "rgba(99,102,241,0.2)" : "rgba(74,85,104,0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 0,
      },
    ],
  });

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center text-xl text-gray-400">
        Loading your dashboard...
      </div>
    );

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Navbar */}
      <nav
        className={`flex justify-between items-center px-8 py-4 sticky top-0 z-50 backdrop-blur-md border-b ${
          darkMode ? "border-gray-700/50" : "border-gray-300/50"
        }`}
      >
        <h1 className="text-2xl font-bold text-indigo-400">TradeSim</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.open("https://fullstack-project-backend-production.up.railway.app/api/trades/export", "_blank")}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-all"
          >
            Export CSV
          </button>

          <button
          onClick={() => navigate("/portfolio")}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-xl transition-all"
        >
          Portfolio
        </button>
      <button
        onClick={() => navigate("/trade-history")}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-white transition-all"
      >
        📜 Trade History
      </button>
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-700/30 transition-all"
    >
      {darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white transition-all"
    >
      <LogOut size={16} /> Logout
    </button>
  </div>
</nav>


      {/* Portfolio Summary */}
      <section className="p-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`rounded-2xl p-6 text-center shadow-lg backdrop-blur-md ${
            darkMode
              ? "bg-gray-800/30 border border-gray-700/40"
              : "bg-white border border-gray-200"
          }`}
        >
          <Wallet
            className={`mx-auto mb-3 ${darkMode ? "text-indigo-400" : "text-gray-700"}`}
            size={30}
          />
          <h2 className="text-2xl font-bold mb-4 text-indigo-400">Portfolio Summary</h2>

          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-gray-400">💰 Cash Balance</p>
              <p className="text-2xl font-semibold">
                ${Number(wallet?.cashBalance || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-gray-400">📊 Stock Value</p>
              <p className="text-2xl font-semibold">
                ${Number(wallet?.totalStockValue || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-gray-400">💼 Total Portfolio</p>
              <p className="text-2xl font-semibold text-indigo-400">
                ${Number(wallet?.totalPortfolioValue || 0).toLocaleString()}
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Top Stocks Section */}
      <section className="p-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            🔥 Live Market — Top Stocks to Buy/Sell
          </h3>
          <div className="flex items-center gap-3 text-sm text-gray-400">
            {lastUpdated && <span>Last updated: {lastUpdated}</span>}
            <button
              onClick={fetchAll}
              disabled={refreshing}
              className={`flex items-center gap-1 px-3 py-1 border rounded-lg ${
                refreshing
                  ? "opacity-50 cursor-not-allowed"
                  : darkMode
                  ? "border-gray-700 hover:bg-gray-800"
                  : "border-gray-300 hover:bg-gray-200"
              }`}
            >
              <RefreshCcw size={14} className={refreshing ? "animate-spin" : ""} />
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {market.length === 0 ? (
            <p className="text-gray-400">Fetching live stock data...</p>
          ) : (
            market.map((stock, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`p-5 rounded-2xl backdrop-blur-md hover:scale-105 transition-transform ${
                  darkMode
                    ? "bg-gray-800/30 border border-gray-700/40"
                    : "bg-white border border-gray-200 shadow-md"
                }`}
              >
                <h4 className="text-lg font-semibold">{stock.symbol}</h4>
                <p className="text-gray-400">{stock.name}</p>
                <p className="text-2xl font-semibold mt-2">
                  ${Number(stock.price || 0).toFixed(2)}
                </p>
                <p
                  className={`text-sm mt-1 ${
                    stock.changePercent >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {stock.changePercent >= 0 ? "+" : ""}
                  {Number(stock.changePercent || 0).toFixed(2)}% Today
                </p>

                <div className="mt-4 flex justify-between">
                  <button
                    onClick={() => openTradeModal("buy", stock)}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl"
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => openTradeModal("sell", stock)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl"
                  >
                    Sell
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Trade Modal */}
      {showModal && selectedStock && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
          <div
            className={`p-6 rounded-2xl w-96 shadow-xl ${
              darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold capitalize">
                {tradeType} {selectedStock.symbol}
              </h2>
              <button onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>
            <p className="mb-2 text-gray-400">
              Price per share: ${selectedStock.price.toFixed(2)}
            </p>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity"
              className={`w-full px-4 py-2 rounded-lg mb-4 border ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-gray-100 border-gray-300 text-gray-900"
              }`}
            />
            <button
              onClick={confirmTrade}
              className={`w-full py-2 rounded-lg font-semibold transition-all ${
                tradeType === "buy"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              } text-white`}
            >
              Confirm {tradeType.toUpperCase()}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
