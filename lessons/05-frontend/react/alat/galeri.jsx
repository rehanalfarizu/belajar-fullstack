// Galeri: daftar semua komponen contoh, latihan, dan kunci. Buka dengan `npm run dev`.
import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";

const semua = import.meta.glob([
  "/bab-*/contoh/**/*.jsx",
  "/bab-*/latihan/*.jsx",
  "/bab-*/kunci-kode/*.jsx",
  "/bab-13-proyek-latihan/*/code/*.jsx",
  // Latihan ini berawal dari HTML yang sengaja belum bisa dikompilasi sebagai JSX.
  "!/bab-01-react-dan-jsx/latihan/03-pindah-html.jsx",
  "!**/*.test.jsx",
  "!**/*.uji.jsx",
]);

function Daftar() {
  const perBab = {};
  for (const path of Object.keys(semua).sort()) {
    const bab = path.split("/")[1];
    (perBab[bab] ??= []).push(path);
  }
  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 760, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Galeri Kelas React</h1>
      <p>Pilih file untuk melihat komponennya. File harus punya <code>export default</code>.</p>
      {Object.entries(perBab).map(([bab, daftar]) => (
        <section key={bab}>
          <h2>{bab}</h2>
          <ul>
            {daftar.map((path) => (
              <li key={path}>
                <a href={"?f=" + encodeURIComponent(path)}>{path.split("/").slice(2).join("/")}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

function Tampil({ path }) {
  const Komponen = lazy(semua[path]);
  return (
    <>
      <p style={{ fontFamily: "system-ui", fontSize: 14 }}>
        <a href="/">← galeri</a> · <code>{path}</code>
      </p>
      <hr />
      <Suspense fallback={<p>Memuat...</p>}>
        <Komponen />
      </Suspense>
    </>
  );
}

const f = new URLSearchParams(location.search).get("f");
createRoot(document.getElementById("root")).render(
  <StrictMode>{f && semua[f] ? <Tampil path={f} /> : <Daftar />}</StrictMode>,
);
