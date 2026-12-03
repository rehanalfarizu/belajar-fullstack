// Tampilan bersama untuk keadaan memuat dan error.
export default function Keadaan({ memuat, error, ulangi, pesanMemuat = "Memuat...", children }) {
  if (memuat) return <p role="status">{pesanMemuat}</p>;
  if (error) {
    return (
      <div role="alert">
        <p>Gagal memuat: {error}</p>
        <button onClick={ulangi}>Coba lagi</button>
      </div>
    );
  }
  return children;
}
