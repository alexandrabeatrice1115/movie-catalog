const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const IMAGE_URL = import.meta.env.VITE_TMDB_IMAGE_URL;

export const getPopularMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=id-ID`);
  const data = await res.json();
  return data.results || [];
};

export const searchMovies = async (query) => {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=id-ID`);
  const data = await res.json();
  return data.results || [];
};

export const getMovieDetail = async (id) => {
  // Coba ambil versi Indonesia dulu
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=id-ID`);
  const data = await res.json();

  // Kalau sinopsis (overview) kosong, ambil versi default/Inggris sebagai fallback
  if (!data.overview) {
    const resEn = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
    const dataEn = await resEn.json();
    data.overview = dataEn.overview || "";
  }

  return data;
};

export const getMovieCredits = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=id-ID`);
  const data = await res.json();
  const director = data.crew?.find(person => person.job === "Director");
  return director ? director.name : "Tidak diketahui";
};

export const getMovieVideos = async (id) => {
  // Coba ambil video versi Indonesia dulu
  const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}&language=id-ID`);
  const data = await res.json();

  // Kalau hasilnya kosong, ambil video default (biasanya bahasa Inggris)
  if (!data.results || data.results.length === 0) {
    const resEn = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`);
    const dataEn = await resEn.json();
    return dataEn.results || [];
  }

  return data.results || [];
};

export const getMoviesByGenre = async (genreId) => {
  const res = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&language=id-ID`);
  const data = await res.json();
  return data.results || [];
};

export const getImageUrl = (path) => (path ? `${IMAGE_URL}${path}` : "https://placehold.co/300x450");