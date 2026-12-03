import { useState } from "react";

export default function FormMasuk({ onMasuk }) {
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [error, setError] = useState("");
  const [mengirim, setMengirim] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    if (!email.trim() || !sandi) {
      setError("Email dan kata sandi wajib diisi");
      return;
    }
    setError("");
    setMengirim(true);
    try {
      await onMasuk({ email: email.trim().toLowerCase(), sandi });
    } catch (err) {
      setError(err.message);
    } finally {
      setMengirim(false);
    }
  }

  return (
    <form onSubmit={kirim} noValidate>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="sandi">Kata sandi</label>
      <input id="sandi" type="password" value={sandi} onChange={(e) => setSandi(e.target.value)} />
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={mengirim}>
        {mengirim ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}
