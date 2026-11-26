import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth.jsx";

export default function Masuk() {
  const { masuk } = useAuth();
  const navigate = useNavigate();
  const lokasi = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mengirim, setMengirim] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    setMengirim(true);
    setError("");
    try {
      await masuk(email.trim(), password);
      navigate(lokasi.state?.dari ?? "/", { replace: true });
    } catch (err) {
      setError(err.message);
      setMengirim(false);
    }
  }

  return (
    <>
      <h1>Masuk</h1>
      <form onSubmit={kirim}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label htmlFor="password">Kata sandi</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={mengirim}>
          {mengirim ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </>
  );
}
