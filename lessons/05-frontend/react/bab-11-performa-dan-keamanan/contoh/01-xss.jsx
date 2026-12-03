const komentar = 'Bagus! <img src=x onerror="alert(\'dicuri\')">';
const situs = "javascript:alert('dicuri')";

export default function Xss() {
  return (
    <div>
      <h2>Aman: teks biasa</h2>
      <p>{komentar}</p>

      <h2>Berbahaya: dangerouslySetInnerHTML</h2>
      <p>(tidak dirender di contoh ini; lihat kode)</p>
      {/* <p dangerouslySetInnerHTML={{ __html: komentar }} /> */}

      <h2>Tautan dari pengguna</h2>
      <p>{situs.startsWith("https://") ? <a href={situs}>Situs</a> : "Tautan ditolak"}</p>
    </div>
  );
}
