# BebseMovie 🎬

Aplikasi katalog film interaktif yang menampilkan film-film populer dari seluruh dunia, dilengkapi fitur pencarian, detail film, trailer, dan watchlist pribadi.

## Fitur
- Lihat daftar film populer
- Cari film secara real-time
- Lihat detail film, sinopsis, dan trailer
- Simpan film ke Watchlist (perlu login)
- Autentikasi: Register, Login, Logout

## Tech Stack
- React + Vite
- React Router DOM
- TMDB API
- Tailwind CSS
- Vercel (deployment)

## Link Deploy
https://movie-catalog-nu-tan.vercel.app

## Cara Menjalankan Lokal

1. Clone repository ini
2. Install dependencies:
   npm install
3. Buat file .env dan isi sesuai .env.example
4. Jalankan project:
   npm run dev

## Environment Variables

Buat file `.env` di root project:
VITE_TMDB_API_KEY=your_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_URL=https://image.tmdb.org/t/p/w500