function MarketExplorer({ darkMode }) {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  const popularStocks = ["AAPL", "TSLA", "NVDA", "MSFT", "GOOGL"]; // Popular symbols

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const token = "d2bq37hr01qvh3vcrrsgd2bq37hr01qvh3vcrrt0"; // Replace with your Finnhub API key
        const requests = popularStocks.map((symbol) =>
          axios.get(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`)
        );

        const responses = await Promise.all(requests);
        const data = responses.map((res, i) => ({
          symbol: popularStocks[i],
          price: res.data.c,
          change: ((res.data.c - res.data.pc) / res.data.pc) * 100, // % change
        }));

        setStocks(data);
      } catch (err) {
        console.error("Error fetching stock data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, []);

  const handleTrade = (symbol, type) => {
    const quantity = prompt(`Enter quantity to ${type} ${symbol}:`);
    if (!quantity || isNaN(quantity) || quantity <= 0) {
      alert("Invalid quantity!");
      return;
    }
    alert(`${type} ${quantity} shares of ${symbol}`);
    // TODO: Integrate with backend API to execute trade
  };

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
      {loading ? (
        <p className="text-gray-400">Fetching market data...</p>
      ) : (
        stocks.map((stock, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className={`p-5 backdrop-blur-md rounded-2xl ${
              darkMode
                ? "bg-gray-800/30 border border-gray-700/40"
                : "bg-white border border-gray-200 shadow-md"
            }`}
          >
            <h4 className="text-lg font-semibold">{stock.symbol}</h4>
            <p className="mt-2 text-2xl font-semibold">
              ${stock.price?.toFixed(2) || "0.00"}
            </p>
            <p
              className={`mt-1 text-sm ${
                stock.change >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {stock.change >= 0 ? "▲" : "▼"} {stock.change?.toFixed(2) || 0}%
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => handleTrade(stock.symbol, "Buy")}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-medium transition-all"
              >
                Buy
              </button>
              <button
                onClick={() => handleTrade(stock.symbol, "Sell")}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl font-medium transition-all"
              >
                Sell
              </button>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}

export default MarketExplorer;
