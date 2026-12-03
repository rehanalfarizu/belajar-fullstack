// ============================================================
// SOAL 02 (bagian B–E) — Menguji tombol keranjang + Context
// ============================================================
// Komponen `AddToCartButton`, `CartProvider`, dan `CartBadge` sudah tersedia
// di bawah. KAMU menulis test-nya: ubah setiap `test.todo(...)` jadi test
// sungguhan. File ini juga pemanasan untuk soal 03 (integrasi), karena
// tombol dan lencana keranjang bekerja bersama lewat Context.
//
// Pasang (sama dengan Kelas React):
//   npm install --save-dev vitest jsdom @testing-library/react \
//     @testing-library/jest-dom @testing-library/user-event
// Setup sama dengan 02-react-testing-library.test.jsx.
//
// Jalankan:
//   npx vitest run 03-add-to-cart-button.test.jsx
//
// Kunci jawaban: ../solusi-jangan-dibuka-dulu.md (jangan dibuka dulu).
// ============================================================

import { describe, test } from "vitest";
import { createContext, useCallback, useContext, useState } from "react";
// Impor ini akan kamu pakai saat mengubah test.todo jadi test sungguhan:
// import { afterEach, expect, vi } from "vitest";
// import { render, screen } from "@testing-library/react";
// import userEvent from "@testing-library/user-event";

// ============================================================
// KOMPONEN YANG DIUJI (jangan diubah, kecuali untuk uji mutasi)
// ============================================================

// Mengirim perubahan keranjang ke server. Di test, `fetch` diganti versi palsu
// (vi.spyOn(globalThis, "fetch")), jadi tidak ada request jaringan sungguhan.
async function kirimKeServer(productId, aksi) {
  const res = await fetch(`/api/cart/${aksi}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = useCallback(async (productId) => {
    await kirimKeServer(productId, "add");
    setItems((lama) => (lama.includes(productId) ? lama : [...lama, productId]));
  }, []);

  const removeFromCart = useCallback(async (productId) => {
    await kirimKeServer(productId, "remove");
    setItems((lama) => lama.filter((id) => id !== productId));
  }, []);

  const isi = {
    items,
    cartCount: items.length,
    isInCart: (productId) => items.includes(productId),
    addToCart,
    removeFromCart,
  };
  return <CartContext value={isi}>{children}</CartContext>;
}

export function useCart() {
  const isi = useContext(CartContext);
  if (!isi) throw new Error("useCart harus dipakai di dalam CartProvider");
  return isi;
}

export function CartBadge() {
  const { cartCount } = useCart();
  return <p role="status">Keranjang: {cartCount}</p>;
}

export function AddToCartButton({ productId, disabled = false }) {
  const { isInCart, addToCart, removeFromCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const added = isInCart(productId);
  const nonaktif = disabled || loading || !productId;

  async function handleClick() {
    if (nonaktif) return;
    setLoading(true);
    setError("");
    try {
      if (added) await removeFromCart(productId);
      else await addToCart(productId);
    } catch {
      setError("Gagal memperbarui keranjang. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  // Tombol <button> bawaan sudah bisa dipicu dengan Enter dan Spasi,
  // jadi tidak perlu onKeyDown buatan sendiri.
  return (
    <>
      <button type="button" onClick={handleClick} disabled={nonaktif} aria-busy={loading || undefined}>
        {loading ? "Adding..." : added ? "Added!" : "Add to Cart"}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}

// ============================================================
// HELPER (isi sendiri)
// ============================================================
// TODO(human): Tulis `renderWithCart(ui)` yang memanggil `render` dengan opsi
//              `wrapper: CartProvider`, supaya setiap test tidak mengulang
//              pembungkus Provider.
// Selesai kalau: semua test di bawah memakai helper ini.

// ============================================================
// TESTS (isi sendiri)
// ============================================================
// Petunjuk umum:
//   - Buat `fetch` palsu: vi.spyOn(globalThis, "fetch").mockResolvedValue(
//       new Response(null, { status: 200 })). Pulihkan di afterEach dengan
//     vi.restoreAllMocks().
//   - Cari tombol lewat getByRole("button", { name: ... }), bukan class CSS.

describe("AddToCartButton — tampilan awal", () => {
  test.todo('menampilkan tombol "Add to Cart"');
  test.todo("lencana keranjang mulai dari 0");
});

describe("AddToCartButton — klik dan toggle", () => {
  // TODO(human): Klik dengan userEvent (ingat `await`), lalu tunggu
  //              perubahan dengan findByRole.
  test.todo('klik pertama: tombol jadi "Added!" dan lencana jadi 1');
  test.todo('klik kedua: tombol kembali "Add to Cart" dan lencana jadi 0');
  test.todo("fetch dipanggil ke /api/cart/add dengan productId yang benar");
});

describe("AddToCartButton — loading dan error", () => {
  // TODO(human): Untuk mengamati loading, buat fetch palsu yang belum selesai
  //              (Promise yang kamu selesaikan sendiri di tengah test).
  test.todo('selama menunggu server: teks "Adding...", tombol nonaktif, aria-busy="true"');
  test.todo("server menjawab 500: pesan role=alert muncul dan lencana tidak berubah");
  test.todo("jaringan putus (fetch reject): pesan error yang sama muncul");
});

describe("AddToCartButton — keyboard dan aksesibilitas", () => {
  test.todo("bisa difokus dengan Tab");
  test.todo("bisa dipicu dengan Enter");
  test.todo("bisa dipicu dengan Spasi");
});

describe("AddToCartButton — kasus tepi", () => {
  test.todo("klik lagi saat masih menunggu server tidak mengirim request kedua");
  test.todo("prop disabled: klik tidak melakukan apa-apa");
  test.todo("productId kosong: tombol nonaktif");
  test.todo("dipakai di luar CartProvider: melempar error yang jelas");
});
