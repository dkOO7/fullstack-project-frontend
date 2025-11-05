import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import ProtectedRoute from "./components/protectedRoute.jsx";
import TradeHistory from "./pages/TradeHistory.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";

function App() {
  // Optional — automatically redirect logged-in users away from /auth
  const token = localStorage.getItem("jwt");

  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth route (redirect if already logged in) */}

         <Route path="/auth" element={<AuthPage />} />


        {/* Protected route */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trade-history"
          element={
            <ProtectedRoute>
              <TradeHistory />
            </ProtectedRoute>
          }
        />
        {/* Catch-all route (optional) */}
        <Route path="*" element={<Navigate to="/" replace />} />

        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>
    </Router>
  );
}

export default App;
