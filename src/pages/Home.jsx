import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPopularMovies, searchMovies, getImageUrl } from "../data";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const data = query ? await searchMovies(query) : await getPopularMovies();
      setMovies(data);
      setLoading(false);
    };
    const timeout = setTimeout(fetchMovies, 400);
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>🎬 BebseMovie</h1>
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="🔍 Cari film..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "10px 20px", width: "300px", borderRadius: "20px", border: "1px solid #ddd", fontSize: "1rem", outline: "none" }}
        />
      </div>
      {loading ? (
        <p style={{ textAlign: "center", fontSize: "1.2rem" }}>⏳ Loading film...</p>
      ) : movies.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>Film tidak ditemukan.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "20px" }}>
          {movies.map((m) => (
            <div key={m.id}
              style={{ borderRadius: "10px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", transition: "transform 0.2s", backgroundColor: "#fff" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <img
                src={m.poster_path ? getImageUrl(m.poster_path) : "https://placehold.co/160x240?text=No+Poster"}
                alt={m.title}
                style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: "10px" }}>
                <p style={{ margin: "0 0 4px", fontWeight: "bold", fontSize: "0.85rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.title}</p>
                <p style={{ margin: "0 0 8px", fontSize: "0.75rem", color: "#888" }}>
                  {m.release_date?.slice(0, 4)} · ⭐ {m.vote_average?.toFixed(1)}
                </p>
                <Link to={`/movie/${m.id}`} style={{ fontSize: "0.85rem", color: "#e50914", textDecoration: "none", fontWeight: "bold" }}>
                  Lihat Detail →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}