import { useState, useEffect } from "react";

export default function About() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Mengambil data user yang sedang login dari 'userAccount'
    const loggedInUser = JSON.parse(localStorage.getItem("userAccount"));
    setCurrentUser(loggedInUser);
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Tentang Aplikasi</h1>
      <p>Proyek Capstone Frontend Neo Telemetri 2026 - Tema Hiburan & Lifestyle.</p>
      
      <div style={{ 
        marginTop: "40px", padding: "20px", border: "1px solid #ddd", 
        borderRadius: "10px", display: "inline-block", minWidth: "300px" 
      }}>
        <h3>Profil Pengunjung</h3>
        {currentUser ? (
          <div style={{ textAlign: "left" }}>
            <p><strong>Username:</strong> {currentUser.username}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
          </div>
        ) : (
          <p>Kamu belum login.</p>
        )}
      </div>
    </div>
  );
}