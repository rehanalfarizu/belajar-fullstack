// ============================================================
// BONUS — Menguji reducer keranjang, selector, dan pemuatan async
// ============================================================
// Lanjutan Kelas React bab 08 (useReducer). Reducer, selector, dan fungsi
// pemuat data sudah tersedia di bawah. KAMU menulis test-nya: ubah setiap
// `test.todo` jadi test sungguhan.
//
// Kenapa reducer enak diuji: ia fungsi murni. Beri state dan aksi, periksa
// state baru. Tidak perlu render, tidak perlu browser.
//
// Pasang:
//   npm install --save-dev vitest
//
// Jalankan (sesuaikan path):
//   npx vitest run 05-bonus-reducer-keranjang.test.js
//
// Kunci jawaban: ../solusi-jangan-dibuka-dulu.md (jangan dibuka dulu).
// ============================================================

import { describe, test } from "vitest";
// Impor ini akan kamu pakai saat menulis test:
// import { afterEach, expect, vi } from "vitest";

// ============================================================
// KODE YANG DIUJI (jangan diubah, kecuali untuk uji mutasi)
// ============================================================

export const AWAL = { barang: [], status: "diam", error: null };
// barang: Array<{ id, nama, harga, jumlah }>
// status: "diam" | "memuat" | "berhasil" | "gagal"

export function keranjangReducer(state, aksi) {
  switch (aksi.type) {
    case "tambah": {
      const { id, nama, harga } = aksi.barang;
      const ada = state.barang.some((b) => b.id === id);
      if (ada) {
        return {
          ...state,
          barang: state.barang.map((b) => (b.id === id ? { ...b, jumlah: b.jumlah + 1 } : b)),
        };
      }
      return { ...state, barang: [...state.barang, { id, nama, harga, jumlah: 1 }] };
    }
    case "ubahJumlah": {
      if (aksi.jumlah <= 0) {
        return { ...state, barang: state.barang.filter((b) => b.id !== aksi.id) };
      }
      return {
        ...state,
        barang: state.barang.map((b) => (b.id === aksi.id ? { ...b, jumlah: aksi.jumlah } : b)),
      };
    }
    case "hapus":
      return { ...state, barang: state.barang.filter((b) => b.id !== aksi.id) };
    case "kosongkan":
      return { ...state, barang: [] };
    case "mulaiMuat":
      return { ...state, status: "memuat", error: null };
    case "berhasilMuat":
      return { ...state, status: "berhasil", barang: aksi.barang };
    case "gagalMuat":
      return { ...state, status: "gagal", error: aksi.pesan };
    default:
      throw new Error(`Aksi tidak dikenal: ${aksi.type}`);
  }
}

// Selector: fungsi kecil yang membaca state. Hasilnya diturunkan, tidak disimpan.
export const totalHarga = (state) => state.barang.reduce((jml, b) => jml + b.harga * b.jumlah, 0);
export const jumlahBarang = (state) => state.barang.reduce((jml, b) => jml + b.jumlah, 0);
export const kosong = (state) => state.barang.length === 0;

// Memuat isi keranjang dari server. `dispatch` adalah fungsi dari useReducer.
// Di test, kamu bisa memberi `dispatch` palsu (vi.fn()) dan `fetch` palsu.
export async function muatKeranjang(dispatch) {
  dispatch({ type: "mulaiMuat" });
  try {
    const res = await fetch("/api/cart");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    dispatch({ type: "berhasilMuat", barang: await res.json() });
  } catch (err) {
    dispatch({ type: "gagalMuat", pesan: err.message });
  }
}

// ============================================================
// TESTS (isi sendiri)
// ============================================================
// Tips: buat state baru di setiap test supaya test tidak saling bergantung.

describe("keranjangReducer — tambah", () => {
  // TODO(human): Tulis harapanmu dulu (jumlah berapa?), baru jalankan.
  // Selesai kalau: ada test untuk barang baru DAN barang yang sudah ada.
  test.todo("barang baru masuk dengan jumlah 1");
  test.todo("barang yang sama menaikkan jumlah, bukan menambah baris");
  test.todo("state lama tidak berubah (petunjuk: Object.freeze)");
});

describe("keranjangReducer — ubahJumlah, hapus, kosongkan", () => {
  test.todo("ubahJumlah hanya mengubah barang yang dituju");
  test.todo("ubahJumlah ke 0 atau negatif membuang barang itu");
  test.todo("hapus dengan id yang tidak ada tidak mengubah isi");
  test.todo("kosongkan membuang semua barang tapi status tetap");
  test.todo("aksi tidak dikenal melempar error");
});

describe("selector", () => {
  // TODO(human): Hitung hasil yang diharapkan dengan tanganmu, bukan dari
  //              output selector.
  test.todo("totalHarga = harga x jumlah untuk semua barang");
  test.todo("jumlahBarang menjumlah semua jumlah");
  test.todo("kosong benar hanya untuk keranjang tanpa barang");
});

describe("muatKeranjang — async dengan fetch palsu", () => {
  // TODO(human): Ganti fetch dengan vi.spyOn(globalThis, "fetch") dan
  //              dispatch dengan vi.fn(). Periksa URUTAN aksi yang dikirim.
  // Petunjuk: pulihkan fetch asli di afterEach (vi.restoreAllMocks).
  // Selesai kalau: jalur sukses, HTTP error, dan jaringan putus semua diuji.
  test.todo("sukses: mulaiMuat lalu berhasilMuat dengan data dari server");
  test.todo("HTTP 500: mulaiMuat lalu gagalMuat dengan pesan 'HTTP 500'");
  test.todo("jaringan putus: gagalMuat dengan pesan dari error");
});

describe("Integrasi — alur keranjang lengkap", () => {
  // TODO(human): Satu skenario nyata lewat reducer: tambah, tambah lagi,
  //              ubah jumlah, hapus. Cek totalHarga di setiap langkah.
  test.todo("tambah -> ubah -> hapus menghasilkan total yang benar");
});
