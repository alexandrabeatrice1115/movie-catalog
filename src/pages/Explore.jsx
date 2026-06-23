import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getMoviesByGenre, searchMovies, getImageUrl } from "../data";

export default function Explore() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState(28);

  const genres = [
    { id: 28, name: "Action" }, { id: 35, name: "Comedy" },
    { id: 18, name: "Drama" }, { id: 27, name: "Horror" }, { id: 878, name: "Sci-Fi" }
  ];

  useEffect(() => {
    getMoviesByGenre(activeGenre).then(setMovies);
  }, [activeGenre]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query) {
      const results = await searchMovies(query);
      setMovies(results);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <form onSubmit={handleSearch} style={{ marginBottom: "30px", textAlign: "center" }}>
        <input type="text" placeholder="Cari film..." value={query} onChange={(e) => setQuery(e.target.value)} style={{ padding: "10px", width: "50%" }} />
        <button type="submit" style={{ padding: "10px 20px" }}>Cari</button>
      </form>

      <div style={{ display: "flex", gap: "10px", marginBottom: "30px", justifyContent: "center", flexWrap: "wrap" }}>
        {genres.map(g => (
          <button key={g.id} onClick={() => setActiveGenre(g.id)} style={{ padding: "10px 20px", backgroundColor: activeGenre === g.id ? "#007bff" : "#eee" }}>
            {g.name}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
        {movies.map(m => (
          <Link to={`/movie/${m.id}`} key={m.id} style={{ textDecoration: "none", color: "black" }}>
            <img src={getImageUrl(m.poster_path)} style={{ width: "100%", borderRadius: "10px" }} />
            <h3 style={{ fontSize: "1rem" }}>{m.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}