export default function JebakanNol() {
  const pesan = [];   // misalnya belum ada pesan baru
  return (
    <div>
      <p>Salah: {pesan.length && <span>{pesan.length} pesan baru</span>}</p>
      <p>Benar: {pesan.length > 0 && <span>{pesan.length} pesan baru</span>}</p>
    </div>
  );
}
