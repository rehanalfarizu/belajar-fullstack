import { Component, lazy, Suspense, useState } from "react";

export class PenangkapError extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error("Ditangkap PenangkapError:", error);   // di aplikasi nyata: kirim ke layanan log
  }

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.cadangan) return this.props.cadangan;
    return (
      <div role="alert">
        <p>Bagian ini gagal dimuat.</p>
        <button onClick={() => this.setState({ error: null })}>Coba lagi</button>
      </div>
    );
  }
}

const Laporan = lazy(() => import("./laporan.jsx"));

export default function Dasbor() {
  const [buka, setBuka] = useState(false);
  if (!buka) return <button onClick={() => setBuka(true)}>Buka laporan</button>;
  return (
    <PenangkapError>
      <Suspense fallback={<p role="status">Memuat laporan...</p>}>
        <Laporan />
      </Suspense>
    </PenangkapError>
  );
}
