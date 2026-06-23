import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import MovieDetail from "./pages/MovieDetail";
import Watchlist from "./pages/Watchlist";
import About from "./pages/About";
import Login from "./pages/Login";
import ProtectedRoute from "./ProtectedRoute";

export default function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userAccount");
    alert("Kamu berhasil logout!");
    window.location.reload();
  };

  return (
    <Router>
      <nav style={{ padding: "15px", backgroundColor: "#1e1e24", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* Nama Website */}
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "1.5rem" }}>
          BebseMovie
        </Link>

        {/* Menu Navigasi */}
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Beranda</Link>
          <Link to="/explore" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Eksplorasi</Link>
          <Link to="/watchlist" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Watchlist</Link>
          <Link to="/about" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Tentang</Link>
        </div>

        {/* Tombol Sign In / Logout (Minimalis) */}
        <div>
          {isLoggedIn ? (
            <button onClick={handleLogout} style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "8px 15px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
              Logout
            </button>
          ) : (
            <Link to="/login" style={{ backgroundColor: "#28a745", color: "white", textDecoration: "none", padding: "8px 15px", borderRadius: "5px", fontWeight: "bold" }}>
              Sign In
            </Link>
          )}
        </div>
      </nav>

      <div style={{ fontFamily: "sans-serif" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/watchlist" 
            element={
              <ProtectedRoute>
                <Watchlist />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}