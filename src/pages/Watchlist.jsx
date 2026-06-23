import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../data";

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userAccount"));
    if (user) {
      // Mengambil data berdasarkan email user yang unik
      const key = `watchlist_${user.email}`;
      const saved = JSON.parse(localStorage.getItem(key)) || [];
      setWatchlist(saved);
    }
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Watchlist Saya</h1>
      {watchlist.length === 0 ? (
        <p>Belum ada film di watchlist kamu.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
          {watchlist.map((m) => (
            <Link to={`/movie/${m.id}`} key={m.id} style={{ textDecoration: "none", color: "black" }}>
              <img src={getImageUrl(m.poster_path)} alt={m.title} style={{ width: "100%", borderRadius: "10px" }} />
              <h3>{m.title}</h3>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}