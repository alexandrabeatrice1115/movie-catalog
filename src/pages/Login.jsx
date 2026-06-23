import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const isExist = users.find((u) => u.email === email);

    if (isExist) {
      alert("Email sudah terdaftar!");
      return;
    }

    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    
    // Login otomatis setelah daftar
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userAccount", JSON.stringify(newUser));
    
    alert("Akun berhasil dibuat! Selamat datang.");
    window.location.href = "/";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userAccount", JSON.stringify(user));
      alert("Login berhasil!");
      window.location.href = "/";
    } else {
      alert("Email atau Password salah!");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "auto" }}>
      <h1>{isRegistering ? "Register" : "Login"}</h1>
      <form onSubmit={isRegistering ? handleRegister : handleLogin}>
        {isRegistering && (
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} style={{ display: "block", width: "100%", margin: "10px 0", padding: "10px" }} required />
        )}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: "block", width: "100%", margin: "10px 0", padding: "10px" }} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: "block", width: "100%", margin: "10px 0", padding: "10px" }} required />
        
        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
          {isRegistering ? "Daftar" : "Login"}
        </button>
      </form>
      <p style={{ textAlign: "center", marginTop: "20px" }}>
        {isRegistering ? "Sudah punya akun? " : "Belum punya akun? "}
        <span onClick={() => setIsRegistering(!isRegistering)} style={{ color: "blue", cursor: "pointer" }}>
          {isRegistering ? "Login di sini" : "Daftar di sini"}
        </span>
      </p>
    </div>
  );
}