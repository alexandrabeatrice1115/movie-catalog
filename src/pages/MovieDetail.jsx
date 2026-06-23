import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetail, getMovieVideos, getImageUrl, getMovieCredits } from "../data";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [director, setDirector] = useState("");
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const detail = await getMovieDetail(id);
      const videos = await getMovieVideos(id);
      const dir = await getMovieCredits(id);

      setMovie(detail);
      setDirector(dir);
      setTrailer(videos?.find(v => v.type === "Trailer") || null);
    }
    fetchData();
  }, [id]);

  // Cek status watchlist setiap kali movie/id berubah
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("userAccount"));
    setUser(loggedUser);

    if (loggedUser && movie) {
      const key = `watchlist_${loggedUser.email}`;
      const saved = JSON.parse(localStorage.getItem(key)) || [];
      setIsInWatchlist(saved.some((m) => m.id === movie.id));
    }
  }, [movie]);

  const toggleWatchlist = () => {
    if (!user) {
      alert("Silakan login terlebih dahulu untuk menggunakan watchlist.");
      return;
    }

    const key = `watchlist_${user.email}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];

    let updated;
    if (isInWatchlist) {
      // Hapus dari watchlist
      updated = saved.filter((m) => m.id !== movie.id);
    } else {
      // Tambah ke watchlist (simpan data minimal yang dibutuhkan)
      updated = [
        ...saved,
        {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
        },
      ];
    }

    localStorage.setItem(key, JSON.stringify(updated));
    setIsInWatchlist(!isInWatchlist);
  };

  if (!movie) return <div style={{ padding: "40px" }}>Memuat...</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <Link to="/">← Kembali</Link>

      {/* Judul */}
      <h1 style={{ textAlign: "center" }}>{movie.title}</h1>
      <p style={{ textAlign: "center" }}><strong>Sutradara:</strong> {director}</p>

      {/* Gambar diperkecil */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <img
          src={getImageUrl(movie.poster_path)}
          style={{ width: "200px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }}
        />
      </div>

      {/* Tombol Watchlist */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <button
          onClick={toggleWatchlist}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: isInWatchlist ? "#e63946" : "#1d3557",
            color: "white",
          }}
        >
          {isInWatchlist ? "✓ Ada di Watchlist (Klik untuk hapus)" : "+ Masukkan ke Watchlist"}
        </button>
      </div>

      {/* Sinopsis */}
      <h3 style={{ marginTop: "30px" }}>Sinopsis:</h3>
      <p style={{ lineHeight: "1.6", color: "#333", textAlign: "justify" }}>
        {movie.overview || "Maaf, sinopsis untuk film ini tidak tersedia di database."}
      </p>

      {/* Trailer */}
      {trailer && (
        <div style={{ marginTop: "30px" }}>
          <h3>Trailer:</h3>
          <iframe width="100%" height="300" src={`https://www.youtube.com/embed/${trailer.key}`} allowFullScreen style={{ borderRadius: "10px" }} />
        </div>
      )}
    </div>
  );
}