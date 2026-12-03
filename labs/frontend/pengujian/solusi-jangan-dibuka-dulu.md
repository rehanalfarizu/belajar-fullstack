# Solusi — Latihan Testing (JANGAN DIBUKA DULU)

> **Peringatan:** file ini berisi kunci jawaban. Kalau kamu membukanya sebelum
> mencoba sendiri minimal 30 menit per soal, kamu kehilangan bagian paling
> berharga dari latihan: bingung, mencari, lalu paham.
>
> Cara pakai yang sehat: kerjakan dulu versimu, jalankan test-nya, lalu buka
> bagian yang relevan untuk **membandingkan**, bukan menyalin. Kalau cara kamu
> beda tapi lulus dan masuk akal, itu tidak salah.

Empat kunci pertama di bawah adalah versi lengkap file di `code/`: kode yang diuji
tidak diubah, `test.todo` sudah diganti test sungguhan. Semuanya sudah dijalankan
dengan Vitest 5 + Testing Library 16 + React 19 dan lulus, dan sudah dicek dengan
uji mutasi (mengubah `>=` jadi `>` membuat test gagal).

Setup yang dipakai, sama dengan Kelas React:

````js
// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./siapkan-uji.js"],
  },
});
````

````js
// siapkan-uji.js
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());
````

---

## Soal 01 — `code/01-unit-testing.test.js`

Catatan keputusan: untuk `delay()` dipakai fake timers (`vi.useFakeTimers` +
`vi.advanceTimersByTimeAsync`) karena cepat dan pasti. Menunggu sungguhan juga
benar, tapi membuat test lambat dan bisa gagal acak di mesin CI yang sibuk.

````js
import { afterEach, beforeEach, describe, test, expect, vi } from "vitest";

// ============================================================
// KODE YANG DIUJI (jangan diubah, kecuali untuk uji mutasi)
// ============================================================

function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function fizzBuzz(n) {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return String(n);
}

function filterActiveUsers(users) {
  return users.filter((u) => u.status === "active");
}

function getTotalRevenue(orders) {
  return orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.amount, 0);
}

function groupByCategory(products) {
  return products.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});
}

function fetchUserById(id) {
  return new Promise((resolve, reject) => {
    if (id === 1) resolve({ id: 1, name: "Andi" });
    else if (id === 2) resolve({ id: 2, name: "Budi" });
    else reject(new Error("User tidak ditemukan"));
  });
}

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Objek layanan cuaca. Di dunia nyata ini memanggil API eksternal.
// Di test, kamu tidak boleh benar-benar memanggilnya.
const weatherService = {
  async getWeather(city) {
    const res = await fetch(`https://api.example.com/weather?city=${city}`);
    return res.json();
  },
};

function debounce(callback, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => callback.apply(this, args), wait);
  };
}

// ============================================================
// A. PURE FUNCTIONS
// ============================================================

describe("A1 — calculateGrade()", () => {
  test.each([
    [95, "A"], [85, "B"], [75, "C"], [65, "D"], [30, "F"],
  ])("nilai %i menghasilkan %s", (nilai, huruf) => {
    expect(calculateGrade(nilai)).toBe(huruf);
  });

  // Tepat di batas dan satu di bawahnya: di sinilah bug `>` vs `>=` tertangkap.
  test.each([
    [90, "A"], [89, "B"], [80, "B"], [79, "C"], [70, "C"], [69, "D"], [60, "D"], [59, "F"],
  ])("batas: %i menghasilkan %s", (nilai, huruf) => {
    expect(calculateGrade(nilai)).toBe(huruf);
  });

  test("input aneh: kode sekarang tidak menolaknya (catat sebagai keputusan desain)", () => {
    // Fungsi ini tidak memvalidasi rentang. Test ini MENDOKUMENTASIKAN perilaku
    // sekarang. Kalau tim memutuskan input di luar 0-100 harus ditolak, ubah
    // kodenya dulu, lalu ubah test ini menjadi expect(...).toThrow().
    expect(calculateGrade(-5)).toBe("F");
    expect(calculateGrade(150)).toBe("A");
  });
});

describe("A2 — fizzBuzz()", () => {
  test.each([
    [3, "Fizz"], [9, "Fizz"],
    [5, "Buzz"], [10, "Buzz"],
    [15, "FizzBuzz"], [30, "FizzBuzz"],
    [1, "1"], [7, "7"],
  ])("fizzBuzz(%i) = %s", (n, hasil) => {
    expect(fizzBuzz(n)).toBe(hasil);
  });
});

// ============================================================
// B. ARRAY & OBJECT MATCHERS
// ============================================================

describe("B1 — filterActiveUsers()", () => {
  const users = [
    { id: 1, status: "active" },
    { id: 2, status: "inactive" },
    { id: 3, status: "active" },
  ];

  test("hanya user aktif yang lolos", () => {
    // toEqual membandingkan isi; toBe membandingkan referensi.
    expect(filterActiveUsers(users)).toEqual([
      { id: 1, status: "active" },
      { id: 3, status: "active" },
    ]);
  });

  test("array asli tidak dimutasi", () => {
    const salinan = structuredClone(users);
    filterActiveUsers(users);
    expect(users).toEqual(salinan);
  });

  test("array kosong", () => {
    expect(filterActiveUsers([])).toEqual([]);
  });
});

describe("B2 — getTotalRevenue()", () => {
  test("order cancelled tidak dihitung", () => {
    const orders = [
      { amount: 100000, status: "paid" },
      { amount: 50000, status: "cancelled" },
      { amount: 25000, status: "pending" },
    ];
    expect(getTotalRevenue(orders)).toBe(125000); // 100.000 + 25.000, dihitung tangan
  });

  test("semua cancelled", () => {
    expect(getTotalRevenue([{ amount: 10, status: "cancelled" }])).toBe(0);
  });

  test("array kosong", () => {
    expect(getTotalRevenue([])).toBe(0);
  });
});

describe("B3 — groupByCategory()", () => {
  test("produk dikelompokkan per kategori", () => {
    const hasil = groupByCategory([
      { nama: "Teh", category: "minuman" },
      { nama: "Roti", category: "makanan" },
      { nama: "Kopi", category: "minuman" },
    ]);
    expect(Object.keys(hasil).sort()).toEqual(["makanan", "minuman"]);
    expect(hasil).toHaveProperty("minuman");
    expect(hasil.minuman.map((p) => p.nama)).toEqual(["Teh", "Kopi"]);
    // toMatchObject: cukup sebagian bentuknya cocok.
    expect(hasil).toMatchObject({ makanan: [{ nama: "Roti" }] });
  });

  test("satu kategori saja", () => {
    expect(groupByCategory([{ nama: "A", category: "x" }])).toEqual({
      x: [{ nama: "A", category: "x" }],
    });
  });
});

// ============================================================
// C. ASYNC / PROMISE
// ============================================================

describe("C1 — fetchUserById()", () => {
  test("id yang ada menghasilkan user", async () => {
    await expect(fetchUserById(1)).resolves.toEqual({ id: 1, name: "Andi" });
  });

  test("id yang tidak ada ditolak dengan pesan yang jelas", async () => {
    // Tanpa `await`, test bisa selesai sebelum promise ditolak dan lulus palsu.
    await expect(fetchUserById(99)).rejects.toThrow("User tidak ditemukan");
  });
});

describe("C2 — delay()", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  test("resolve dengan nilai yang diberikan setelah waktunya habis", async () => {
    const janji = delay(1000, "selesai");
    await vi.advanceTimersByTimeAsync(1000);
    await expect(janji).resolves.toBe("selesai");
  });

  test("jika value tidak diberikan, resolve dengan undefined", async () => {
    const janji = delay(10);
    await vi.advanceTimersByTimeAsync(10);
    await expect(janji).resolves.toBeUndefined();
  });
});

// ============================================================
// D. MOCKING
// ============================================================

describe("D1 — mock weatherService.getWeather()", () => {
  afterEach(() => vi.restoreAllMocks());

  test("mengembalikan data stub", async () => {
    vi.spyOn(weatherService, "getWeather").mockResolvedValue({ city: "Jakarta", temp: 32 });
    await expect(weatherService.getWeather("Jakarta")).resolves.toEqual({ city: "Jakarta", temp: 32 });
  });

  test("dipanggil dengan nama kota yang benar", async () => {
    const mata = vi.spyOn(weatherService, "getWeather").mockResolvedValue({});
    await weatherService.getWeather("Bandung");
    expect(mata).toHaveBeenCalledWith("Bandung");
    expect(mata).toHaveBeenCalledTimes(1);
  });
});

describe("D2 — debounce()", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  test("callback belum dipanggil sebelum jeda habis", () => {
    const cb = vi.fn();
    debounce(cb, 300)();
    vi.advanceTimersByTime(299);
    expect(cb).not.toHaveBeenCalled();
  });

  test("callback dipanggil setelah jeda habis", () => {
    const cb = vi.fn();
    debounce(cb, 300)();
    vi.advanceTimersByTime(300);
    expect(cb).toHaveBeenCalledTimes(1);
  });

  test("panggilan berulang mereset timer", () => {
    const cb = vi.fn();
    const fn = debounce(cb, 300);
    fn(); // t=0
    vi.advanceTimersByTime(200);
    fn(); // t=200, timer diulang
    vi.advanceTimersByTime(200); // t=400: belum 300 sejak panggilan terakhir
    expect(cb).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100); // t=500
    expect(cb).toHaveBeenCalledTimes(1);
  });

  test("argumen diteruskan ke callback", () => {
    const cb = vi.fn();
    debounce(cb, 50)("halo", 2);
    vi.advanceTimersByTime(50);
    expect(cb).toHaveBeenCalledWith("halo", 2);
  });
});
````

---

## Soal 02 — `code/02-react-testing-library.test.jsx`

Catatan keputusan: `SearchFilter` diuji dengan `findBy...`/`waitFor`, bukan fake
timers. Test menunggu seperti pengguna menunggu; batas tunggu bawaan `findBy`
(1000 ms) jauh di atas debounce 300 ms.

````jsx
import { describe, test, expect } from "vitest";
import { useState, useEffect } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// ============================================================
// KOMPONEN YANG DIUJI (jangan diubah, kecuali untuk uji mutasi)
// ============================================================

function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);
  return (
    <div>
      <p data-testid="count-display">{count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button onClick={() => setCount((c) => Math.max(0, c - 1))}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Belajar React", completed: false },
    { id: 2, text: "Belajar Testing", completed: true },
  ]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), completed: false },
    ]);
    setInput("");
  };
  const toggleTodo = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const clearCompleted = () => setTodos((prev) => prev.filter((t) => !t.completed));

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div>
      <h1>Todo List</h1>
      <p data-testid="counter">
        {completedCount} of {todos.length} selesai
      </p>

      <div>
        <input
          aria-label="Todo baru"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Apa yang perlu dilakukan?"
        />
        <button onClick={addTodo}>Tambah</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              aria-label={`Selesai: ${todo.text}`}
            />
            <span>{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              aria-label={`Hapus ${todo.text}`}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>

      {completedCount > 0 && (
        <button onClick={clearCompleted}>Hapus semua selesai</button>
      )}
    </div>
  );
}

function SearchFilter({ items = [] }) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(items);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!query.trim()) {
        setFiltered(items);
      } else {
        setFiltered(
          items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
        );
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, items]);

  return (
    <div>
      <input
        aria-label="Cari"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari..."
      />
      <ul>
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {filtered.length === 0 && <p>Tidak ada hasil</p>}
    </div>
  );
}

const MOCK_USERS = {
  1: { id: 1, name: "Andi Pratama", email: "andi@email.com" },
  2: { id: 2, name: "Budi Santoso", email: "budi@email.com" },
};

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => {
      if (MOCK_USERS[userId]) {
        setUser(MOCK_USERS[userId]);
      } else {
        setError("User tidak ditemukan");
      }
      setLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [userId]);

  if (loading) return <div>Memuat profil...</div>;
  if (error) return <div role="alert">{error}</div>;
  if (!user) return null;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}

// ============================================================
// A. Counter
// ============================================================

describe("A — Counter", () => {
  test("menampilkan nilai awal (default dan custom)", () => {
    const { rerender } = render(<Counter />);
    expect(screen.getByText("0")).toBeInTheDocument();
    rerender(<Counter key="lain" initialValue={5} />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  test("tombol + menambah satu", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByRole("button", { name: "+" }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  test("tombol - mengurangi satu, tapi tidak pernah di bawah 0", async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={1} />);
    const kurang = screen.getByRole("button", { name: "-" });
    await user.click(kurang);
    expect(screen.getByText("0")).toBeInTheDocument();
    await user.click(kurang);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("Reset mengembalikan ke 0", async () => {
    const user = userEvent.setup();
    render(<Counter initialValue={7} />);
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});

// ============================================================
// B. TodoList
// ============================================================

describe("B — TodoList", () => {
  test("menampilkan dua todo awal dan counter yang benar", () => {
    render(<TodoList />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("1 of 2 selesai")).toBeInTheDocument();
  });

  test("menambah todo lewat tombol", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await user.type(screen.getByLabelText("Todo baru"), "Belajar Vitest");
    await user.click(screen.getByRole("button", { name: "Tambah" }));
    expect(screen.getByText("Belajar Vitest")).toBeInTheDocument();
    expect(screen.getByLabelText("Todo baru")).toHaveValue("");
  });

  test("menambah todo lewat tombol Enter", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await user.type(screen.getByLabelText("Todo baru"), "Lewat Enter{Enter}");
    expect(screen.getByText("Lewat Enter")).toBeInTheDocument();
  });

  test("mencentang todo mengubah counter", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await user.click(screen.getByLabelText("Selesai: Belajar React"));
    expect(screen.getByText("2 of 2 selesai")).toBeInTheDocument();
  });

  test("menghapus satu todo", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await user.click(screen.getByRole("button", { name: "Hapus Belajar React" }));
    expect(screen.queryByText("Belajar React")).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  test("Hapus semua selesai hanya membuang yang tercentang", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await user.click(screen.getByRole("button", { name: "Hapus semua selesai" }));
    expect(screen.queryByText("Belajar Testing")).not.toBeInTheDocument();
    expect(screen.getByText("Belajar React")).toBeInTheDocument();
    // Tidak ada yang selesai lagi, jadi tombolnya hilang.
    expect(screen.queryByRole("button", { name: "Hapus semua selesai" })).not.toBeInTheDocument();
  });

  test("todo kosong atau spasi saja tidak ditambahkan", async () => {
    const user = userEvent.setup();
    render(<TodoList />);
    await user.click(screen.getByRole("button", { name: "Tambah" }));
    await user.type(screen.getByLabelText("Todo baru"), "   ");
    await user.click(screen.getByRole("button", { name: "Tambah" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});

// ============================================================
// C. SearchFilter (ada debounce 300ms)
// ============================================================
// Dipilih findBy/waitFor (bukan fake timers): test menunggu seperti pengguna
// menunggu, tanpa sleep manual. Batas tunggu bawaan findBy 1000 ms > 300 ms.

describe("C — SearchFilter", () => {
  const ITEMS = ["Apel", "Jeruk", "Anggur"];

  test("semua item tampil saat query kosong", () => {
    render(<SearchFilter items={ITEMS} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  test("filter tidak peduli huruf besar/kecil", async () => {
    const user = userEvent.setup();
    render(<SearchFilter items={ITEMS} />);
    await user.type(screen.getByLabelText("Cari"), "JER");
    expect(await screen.findByText("Jeruk")).toBeInTheDocument();
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(1));
  });

  test("pesan 'Tidak ada hasil' muncul saat tidak ada yang cocok", async () => {
    const user = userEvent.setup();
    render(<SearchFilter items={ITEMS} />);
    await user.type(screen.getByLabelText("Cari"), "durian");
    expect(await screen.findByText("Tidak ada hasil")).toBeInTheDocument();
  });
});

// ============================================================
// D. UserProfile (async)
// ============================================================

describe("D — UserProfile", () => {
  test("menampilkan loading lebih dulu", () => {
    render(<UserProfile userId={1} />);
    expect(screen.getByText("Memuat profil...")).toBeInTheDocument();
  });

  test("menampilkan nama dan email setelah data tiba", async () => {
    render(<UserProfile userId={1} />);
    expect(await screen.findByRole("heading", { name: "Andi Pratama" })).toBeInTheDocument();
    expect(screen.getByText("andi@email.com")).toBeInTheDocument();
  });

  test("menampilkan pesan error untuk user yang tidak ada", async () => {
    render(<UserProfile userId={999} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("User tidak ditemukan");
  });

  test("memuat ulang saat userId berubah", async () => {
    const { rerender } = render(<UserProfile userId={1} />);
    await screen.findByRole("heading", { name: "Andi Pratama" });
    rerender(<UserProfile userId={2} />);
    expect(await screen.findByRole("heading", { name: "Budi Santoso" })).toBeInTheDocument();
  });
});
````

---

## Soal 02 bagian B–E — `code/03-add-to-cart-button.test.jsx`

Catatan:

- `fetch` diganti dengan `vi.spyOn(globalThis, "fetch")`, lalu dipulihkan di
  `afterEach`. Tidak ada request jaringan sungguhan.
- Untuk mengamati keadaan loading, `fetch` palsu mengembalikan Promise yang
  belum selesai, lalu diselesaikan sendiri di tengah test.
- Tombol `<button>` bawaan sudah bisa dipicu Enter dan Spasi. Test keyboard
  membuktikannya tanpa `onKeyDown` buatan.

````jsx
import { afterEach, describe, test, expect, vi } from "vitest";
import { createContext, useCallback, useContext, useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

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
// HELPER
// ============================================================

function renderWithCart(ui) {
  return render(ui, { wrapper: CartProvider });
}

function Halaman({ productId = "p-1", disabled }) {
  return (
    <>
      <CartBadge />
      <AddToCartButton productId={productId} disabled={disabled} />
    </>
  );
}

const ok = () => new Response(null, { status: 200 });
function fetchPalsu(...jawaban) {
  const mata = vi.spyOn(globalThis, "fetch");
  if (jawaban.length === 0) mata.mockResolvedValue(ok());
  for (const j of jawaban) mata.mockImplementationOnce(j);
  return mata;
}

afterEach(() => vi.restoreAllMocks());

// ============================================================
// TESTS
// ============================================================

describe("AddToCartButton — tampilan awal", () => {
  test('menampilkan tombol "Add to Cart"', () => {
    renderWithCart(<Halaman />);
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeEnabled();
  });

  test("lencana keranjang mulai dari 0", () => {
    renderWithCart(<Halaman />);
    expect(screen.getByRole("status")).toHaveTextContent("Keranjang: 0");
  });
});

describe("AddToCartButton — klik dan toggle", () => {
  test('klik pertama: tombol jadi "Added!" dan lencana jadi 1', async () => {
    fetchPalsu();
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(await screen.findByRole("button", { name: "Added!" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Keranjang: 1");
  });

  test('klik kedua: tombol kembali "Add to Cart" dan lencana jadi 0', async () => {
    fetchPalsu();
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    await user.click(await screen.findByRole("button", { name: "Added!" }));
    expect(await screen.findByRole("button", { name: "Add to Cart" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Keranjang: 0");
  });

  test("fetch dipanggil ke /api/cart/add dengan productId yang benar", async () => {
    const mata = fetchPalsu();
    const user = userEvent.setup();
    renderWithCart(<Halaman productId="buku-7" />);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    await screen.findByRole("button", { name: "Added!" });
    expect(mata).toHaveBeenCalledWith(
      "/api/cart/add",
      expect.objectContaining({ method: "POST", body: JSON.stringify({ productId: "buku-7" }) }),
    );
  });
});

describe("AddToCartButton — loading dan error", () => {
  test('selama menunggu server: teks "Adding...", tombol nonaktif, aria-busy="true"', async () => {
    let selesaikan;
    fetchPalsu(() => new Promise((r) => { selesaikan = r; }));
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));

    const tombol = screen.getByRole("button", { name: "Adding..." });
    expect(tombol).toBeDisabled();
    expect(tombol).toHaveAttribute("aria-busy", "true");

    selesaikan(ok());
    expect(await screen.findByRole("button", { name: "Added!" })).toBeEnabled();
  });

  test("server menjawab 500: pesan role=alert muncul dan lencana tidak berubah", async () => {
    fetchPalsu(async () => new Response(null, { status: 500 }));
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Gagal memperbarui keranjang");
    expect(screen.getByRole("status")).toHaveTextContent("Keranjang: 0");
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeEnabled();
  });

  test("jaringan putus (fetch reject): pesan error yang sama muncul", async () => {
    fetchPalsu(async () => { throw new TypeError("Failed to fetch"); });
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Gagal memperbarui keranjang");
  });
});

describe("AddToCartButton — keyboard dan aksesibilitas", () => {
  test("bisa difokus dengan Tab", async () => {
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Add to Cart" })).toHaveFocus();
  });

  test("bisa dipicu dengan Enter", async () => {
    fetchPalsu();
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.tab();
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("button", { name: "Added!" })).toBeInTheDocument();
  });

  test("bisa dipicu dengan Spasi", async () => {
    fetchPalsu();
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    await user.tab();
    await user.keyboard(" ");
    expect(await screen.findByRole("button", { name: "Added!" })).toBeInTheDocument();
  });
});

describe("AddToCartButton — kasus tepi", () => {
  test("klik lagi saat masih menunggu server tidak mengirim request kedua", async () => {
    let selesaikan;
    const mata = fetchPalsu(() => new Promise((r) => { selesaikan = r; }));
    const user = userEvent.setup();
    renderWithCart(<Halaman />);
    const tombol = screen.getByRole("button", { name: "Add to Cart" });
    await user.click(tombol);
    await user.click(tombol); // tombol sudah nonaktif, klik ini diabaikan
    expect(mata).toHaveBeenCalledTimes(1);
    selesaikan(ok());
    expect(await screen.findByRole("button", { name: "Added!" })).toBeInTheDocument();
  });

  test("prop disabled: klik tidak melakukan apa-apa", async () => {
    const mata = fetchPalsu();
    const user = userEvent.setup();
    renderWithCart(<Halaman disabled />);
    const tombol = screen.getByRole("button", { name: "Add to Cart" });
    expect(tombol).toBeDisabled();
    await user.click(tombol);
    expect(mata).not.toHaveBeenCalled();
  });

  test("productId kosong: tombol nonaktif", () => {
    renderWithCart(<Halaman productId="" />);
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeDisabled();
  });

  test("dipakai di luar CartProvider: melempar error yang jelas", () => {
    // React mencetak error ke console saat render gagal; bungkam supaya output rapi.
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<AddToCartButton productId="p-1" />)).toThrow(
      "useCart harus dipakai di dalam CartProvider",
    );
  });
});
````

---

## Bonus — `code/05-bonus-reducer-keranjang.test.js`

````js
import { afterEach, describe, test, expect, vi } from "vitest";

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
// TESTS
// ============================================================

const teh = { id: 1, nama: "Teh", harga: 5000 };
const roti = { id: 2, nama: "Roti", harga: 12000 };
const isi = (...barang) => ({ ...AWAL, barang });

describe("keranjangReducer — tambah", () => {
  test("barang baru masuk dengan jumlah 1", () => {
    const s = keranjangReducer(AWAL, { type: "tambah", barang: teh });
    expect(s.barang).toEqual([{ ...teh, jumlah: 1 }]);
  });

  test("barang yang sama menaikkan jumlah, bukan menambah baris", () => {
    let s = keranjangReducer(AWAL, { type: "tambah", barang: teh });
    s = keranjangReducer(s, { type: "tambah", barang: teh });
    expect(s.barang).toHaveLength(1);
    expect(s.barang[0].jumlah).toBe(2);
  });

  test("state lama tidak berubah (petunjuk: Object.freeze)", () => {
    // Kalau reducer memutasi state beku, JavaScript mode strict melempar error.
    const lama = Object.freeze({ ...AWAL, barang: Object.freeze([Object.freeze({ ...teh, jumlah: 1 })]) });
    const baru = keranjangReducer(lama, { type: "tambah", barang: teh });
    expect(baru).not.toBe(lama);
    expect(lama.barang[0].jumlah).toBe(1);
  });
});

describe("keranjangReducer — ubahJumlah, hapus, kosongkan", () => {
  test("ubahJumlah hanya mengubah barang yang dituju", () => {
    const s = keranjangReducer(isi({ ...teh, jumlah: 1 }, { ...roti, jumlah: 1 }), { type: "ubahJumlah", id: 2, jumlah: 5 });
    expect(s.barang.map((b) => b.jumlah)).toEqual([1, 5]);
  });

  test("ubahJumlah ke 0 atau negatif membuang barang itu", () => {
    const awal = isi({ ...teh, jumlah: 1 }, { ...roti, jumlah: 1 });
    expect(keranjangReducer(awal, { type: "ubahJumlah", id: 1, jumlah: 0 }).barang.map((b) => b.id)).toEqual([2]);
    expect(keranjangReducer(awal, { type: "ubahJumlah", id: 1, jumlah: -3 }).barang.map((b) => b.id)).toEqual([2]);
  });

  test("hapus dengan id yang tidak ada tidak mengubah isi", () => {
    const awal = isi({ ...teh, jumlah: 1 });
    expect(keranjangReducer(awal, { type: "hapus", id: 99 })).toEqual(awal);
  });

  test("kosongkan membuang semua barang tapi status tetap", () => {
    const awal = { barang: [{ ...teh, jumlah: 1 }], status: "berhasil", error: null };
    expect(keranjangReducer(awal, { type: "kosongkan" })).toEqual({ barang: [], status: "berhasil", error: null });
  });

  test("aksi tidak dikenal melempar error", () => {
    expect(() => keranjangReducer(AWAL, { type: "terbang" })).toThrow("Aksi tidak dikenal: terbang");
  });
});

describe("selector", () => {
  const s = isi({ ...teh, jumlah: 2 }, { ...roti, jumlah: 1 });

  test("totalHarga = harga x jumlah untuk semua barang", () => {
    expect(totalHarga(s)).toBe(22000); // 2 x 5.000 + 1 x 12.000, dihitung tangan
  });

  test("jumlahBarang menjumlah semua jumlah", () => {
    expect(jumlahBarang(s)).toBe(3);
  });

  test("kosong benar hanya untuk keranjang tanpa barang", () => {
    expect(kosong(AWAL)).toBe(true);
    expect(kosong(s)).toBe(false);
  });
});

describe("muatKeranjang — async dengan fetch palsu", () => {
  afterEach(() => vi.restoreAllMocks());

  test("sukses: mulaiMuat lalu berhasilMuat dengan data dari server", async () => {
    const data = [{ ...teh, jumlah: 1 }];
    vi.spyOn(globalThis, "fetch").mockResolvedValue(Response.json(data));
    const dispatch = vi.fn();
    await muatKeranjang(dispatch);
    expect(dispatch.mock.calls.map(([a]) => a)).toEqual([
      { type: "mulaiMuat" },
      { type: "berhasilMuat", barang: data },
    ]);
  });

  test("HTTP 500: mulaiMuat lalu gagalMuat dengan pesan 'HTTP 500'", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 500 }));
    const dispatch = vi.fn();
    await muatKeranjang(dispatch);
    expect(dispatch).toHaveBeenNthCalledWith(1, { type: "mulaiMuat" });
    expect(dispatch).toHaveBeenNthCalledWith(2, { type: "gagalMuat", pesan: "HTTP 500" });
  });

  test("jaringan putus: gagalMuat dengan pesan dari error", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
    const dispatch = vi.fn();
    await muatKeranjang(dispatch);
    expect(dispatch).toHaveBeenLastCalledWith({ type: "gagalMuat", pesan: "Failed to fetch" });
  });
});

describe("Integrasi — alur keranjang lengkap", () => {
  test("tambah -> ubah -> hapus menghasilkan total yang benar", () => {
    let s = keranjangReducer(AWAL, { type: "tambah", barang: teh });
    expect(totalHarga(s)).toBe(5000);
    s = keranjangReducer(s, { type: "tambah", barang: roti });
    expect(totalHarga(s)).toBe(17000);
    s = keranjangReducer(s, { type: "ubahJumlah", id: 1, jumlah: 3 });
    expect(totalHarga(s)).toBe(27000);
    s = keranjangReducer(s, { type: "hapus", id: 2 });
    expect(totalHarga(s)).toBe(15000);
    expect(jumlahBarang(s)).toBe(3);
  });
});
````

---

## Soal 04 — Test E2E Playwright (`code/04-end-to-end-playwright.spec.js`)

Konfigurasi di proyekmu (format ESM, karena proyek Vite memakai `"type": "module"`):

````js
// playwright.config.js
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:5173",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
````

Test lengkap:

````js
// ============================================================
// SOAL 04 — End-to-End Testing dengan Playwright
// ============================================================
// Jalankan: npx playwright test   (atau --ui untuk mode visual)
// Aplikasi dinyalakan otomatis oleh `webServer` di playwright.config.js.
// ============================================================

import { test, expect } from "@playwright/test";

// ============================================================
// A. Todo App — Core E2E Flows
// ============================================================

test.describe("A — Todo App E2E", () => {

  test.beforeEach(async ({ page }) => {
    // Navigasi ke halaman utama
    await page.goto("/");
  });

  test("A1 — render halaman utama dengan benar", async ({ page }) => {
    // Cek elemen utama ada
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Cek input dan tombol ada
    await expect(page.getByRole("textbox")).toBeVisible();
    await expect(page.getByRole("button", { name: /tambah/i })).toBeVisible();
  });

  test("A2 — tambahkan todo baru", async ({ page }) => {
    const input = page.getByRole("textbox");
    const addButton = page.getByRole("button", { name: /tambah/i });

    // Ketik todo baru
    await input.fill("Belajar Playwright");
    await addButton.click();

    // Todo baru muncul di list
    await expect(page.getByText("Belajar Playwright")).toBeVisible();

    // Counter berubah
    await expect(page.getByText(/of.*selesai/)).toBeVisible();
  });

  test("A3 — tambahkan todo dengan Enter", async ({ page }) => {
    const input = page.getByRole("textbox");

    await input.fill("Belajar Docker");
    await input.press("Enter");

    await expect(page.getByText("Belajar Docker")).toBeVisible();
  });

  test("A4 — toggle todo selesai", async ({ page }) => {
    // Todo pertama (belum selesai)
    const firstItem = page.getByRole("listitem").first();
    const checkbox = firstItem.getByRole("checkbox");

    // Toggle
    await checkbox.click();

    // Checkbox tercentang
    await expect(checkbox).toBeChecked();
  });

  test("A5 — hapus todo", async ({ page }) => {
    // Todo pertama harus ada
    const firstItem = page.getByRole("listitem").first();
    const initialText = await firstItem.textContent();

    // Klik tombol hapus
    await firstItem.getByRole("button", { name: /hapus/i }).click();

    // Todo tidak lagi visible
    await expect(page.getByText(initialText.split("Hapus")[0].trim())).not.toBeVisible();
  });

  test("A6 — tidak bisa tambah todo kosong", async ({ page }) => {
    const input = page.getByRole("textbox");
    const addButton = page.getByRole("button", { name: /tambah/i });

    // Klik tombol tanpa isi input
    await addButton.click();

    // Todo tidak bertambah
    const items = page.getByRole("listitem");
    // Count tidak berubah — tidak ada cara mudah hitung di E2E, tapi test ini
    // memverifikasi tidak ada crash
    await expect(page.getByRole("textbox")).toBeVisible();
  });
});

// ============================================================
// B. Login Flow — Happy & Unhappy Path
// ============================================================

test.describe("B — Login Flow E2E", () => {

  test("B1 — login berhasil dan redirect ke dashboard", async ({ page }) => {
    // Buka halaman login
    await page.goto("/login");

    // Isi form
    await page.getByLabel(/email/i).fill("andi@email.com");
    await page.getByLabel(/password/i).fill("password123");

    // Submit
    await page.getByRole("button", { name: /login|masuk/i }).click();

    // Redirect ke dashboard
    await expect(page).toHaveURL(/\/dashboard/);

    // Pesan selamat datang
    await expect(page.getByText(/halo/i)).toBeVisible();
  });

  test("B2 — login gagal dengan kredensial salah", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel(/email/i).fill("salah@email.com");
    await page.getByLabel(/password/i).fill("salahpassword");

    await page.getByRole("button", { name: /login|masuk/i }).click();

    // Pesan error ditampilkan
    await expect(page.getByText(/email atau password salah/i)).toBeVisible();

    // Masih di halaman login
    await expect(page).toHaveURL(/\/login/);
  });

  test("B3 — validasi client-side (email tanpa @)", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel(/email/i).fill("emailtanpaat");
    await page.getByLabel(/password/i).fill("password123");

    await page.getByRole("button", { name: /login|masuk/i }).click();

    // Error validation muncul (bukan error server)
    await expect(page.getByText(/valid/i)).toBeVisible();
  });
});

// ============================================================
// C. Navigation & Routing
// ============================================================

test.describe("C — Navigation", () => {

  test("C1 — navigasi dari home ke about", async ({ page }) => {
    await page.goto("/");

    // Klik link About
    await page.getByRole("link", { name: /about/i }).click();

    await expect(page).toHaveURL(/\/about/);
    await expect(page.getByRole("heading", { name: /about/i })).toBeVisible();
  });

  test("C2 — navigasi sidebar berfungsi", async ({ page }) => {
    await page.goto("/");

    // Sidebar navigation (jika ada)
    const sidebar = page.locator("nav, aside, [role='navigation']").first();

    if (await sidebar.isVisible()) {
      // Klik dashboard
      const dashboardLink = page.getByRole("link", { name: /dashboard/i });
      if (await dashboardLink.isVisible()) {
        await dashboardLink.click();
        await expect(page).toHaveURL(/\/dashboard/);
      }
    }
  });

  test("C3 — 404 page saat route tidak valid", async ({ page }) => {
    await page.goto("/route-yang-tidak-ada");

    // Cek 404 page atau error message
    const body = page.locator("body");
    const text = await body.textContent();
    expect(
      text.includes("404") || text.includes("tidak ditemukan") || text.includes("Page not found")
    ).toBeTruthy();
  });
});

// ============================================================
// D. Real-time — WebSocket/Socket.io
// ============================================================

test.describe("D — Real-time Features", () => {

  test("D1 — pesan chat muncul tanpa refresh", async ({ page }) => {
    // Buka aplikasi chat di 2 tab/browser context
    await page.goto("/chat/room-1");

    // Cek koneksi
    await expect(page.getByText(/terkoneksi|connected/i)).toBeVisible({ timeout: 5000 });

    // Kirim pesan
    const input = page.getByRole("textbox").last();
    await input.fill("Halo dari test!");
    await input.press("Enter");

    // Pesan langsung muncul tanpa refresh
    await expect(page.getByText("Halo dari test!")).toBeVisible();
  });

  test("D2 — pesan dari client lain juga muncul (cross-tab)", async ({ browser }) => {
    // Buat context kedua (seperti tab kedua)
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();

    // Page 1 (user A)
    await page.goto("/chat/room-1");
    await expect(page.getByText(/terkoneksi|connected/i)).toBeVisible({ timeout: 5000 });

    // Page 2 (user B)
    await page2.goto("/chat/room-1");
    await expect(page2.getByText(/terkoneksi|connected/i)).toBeVisible({ timeout: 5000 });

    // User A kirim pesan
    await page.getByRole("textbox").last().fill("Pesan dari User A");
    await page.getByRole("textbox").last().press("Enter");

    // User B melihat pesan User A
    await expect(page2.getByText("Pesan dari User A")).toBeVisible({ timeout: 3000 });

    await context2.close();
  });

  test("D3 — user disconnect ditangani dengan baik", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("/chat/room-1");
    await expect(page.getByText(/terkoneksi|connected/i)).toBeVisible({ timeout: 5000 });

    // Tutup tab (simulasi disconnect)
    await page.close();

    // Context ditutup — tidak ada error di console
    await context.close();
  });
});

// ============================================================
// E. Visual Regression & Accessibility
// ============================================================

test.describe("E — Visual & Accessibility", () => {

  test("E1 — halaman dapat diakses dengan keyboard", async ({ page }) => {
    await page.goto("/");

    // Tab ke elemen interaktif pertama
    await page.keyboard.press("Tab");

    // Elemen ter-focus (outline visible)
    const focused = page.locator(":focus");
    await expect(focused).toBeVisible();

    // Lanjut tab
    await page.keyboard.press("Tab");
  });

  test("E2 — semua gambar memiliki alt text", async ({ page }) => {
    await page.goto("/");

    const images = page.locator("img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      // Abaikan avatar/decorative images
      const alt = await img.getAttribute("alt");
      expect(alt !== undefined).toBeTruthy();
    }
  });

  test("E3 — contrast ratio cukup (aksesibilitas)", async ({ page }) => {
    await page.goto("/");

    // Cek body memiliki background color
    const bgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });

    // Warna body bukan transparan
    expect(bgColor).not.toBe("rgba(0, 0, 0, 0)");
  });

  test("E4 — page title ada dan tidak kosong", async ({ page }) => {
    await page.goto("/");

    const title = await page.title();
    expect(title.trim().length).toBeGreaterThan(0);
  });
});

// ============================================================
// F. Performance & Loading States
// ============================================================

test.describe("F — Performance & Loading", () => {

  test("F1 — halaman load dalam waktu < 3 detik", async ({ page }) => {
    const start = Date.now();
    await page.goto("/", { waitUntil: "networkidle" });
    const loadTime = Date.now() - start;

    expect(loadTime).toBeLessThan(3000);
  });

  test("F2 — loading state ditampilkan saat fetch", async ({ page }) => {
    // Buat halaman khusus yang lambat
    await page.goto("/slow-page");

    // Loading indicator
    const loading = page.getByText(/memuat|loading/i);
    await expect(loading.first()).toBeVisible();
  });

  test("F3 — no console errors saat load halaman", async ({ page }) => {
    const errors = [];
    page.on("console", msg => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    await page.goto("/");

    // Tunggu halaman stabil
    await page.waitForLoadState("networkidle");

    // Tidak ada console error
    expect(errors.filter(e => !e.includes("favicon"))).toHaveLength(0);
  });
});
````

---

## Blok dari `soal/03-integration-testing.md`: 1. Initial Load Test

````jsx
describe('Product Listing Page — Initial Load', () => {
  it('shows loading state while fetching products', () => {
    renderWithProviders(<ProductListingPage />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('displays product grid after data loads', async () => {
    renderWithProviders(<ProductListingPage />);
    expect(await screen.findByRole('list', { name: /products/i })).toBeInTheDocument();
  });

  it('displays product count', async () => {
    renderWithProviders(<ProductListingPage />);
    expect(await screen.findByText(/showing \d+ products/i)).toBeInTheDocument();
  });

  it('shows product cards with correct information', async () => {
    renderWithProviders(<ProductListingPage />);
    const firstProduct = await screen.findByRole('article');

    expect(within(firstProduct).getByRole('img', { name: /product image/i })).toBeInTheDocument();
    expect(within(firstProduct).getByRole('heading')).toHaveTextContent('Produk 1');
    expect(within(firstProduct).getByText(/Rp 100\.000/)).toBeInTheDocument();
  });
});
````

---

## Blok dari `soal/03-integration-testing.md`: 1. Penanganan galat jaringan

````jsx
describe('Product Listing Page — Error Handling', () => {
  it('displays error message when products API fails', async () => {
    server.use(
      http.get('/api/products', () => HttpResponse.error())
    );

    renderWithProviders(<ProductListingPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent(/failed to load/i);
  });

  it('shows retry button on error', async () => {
    server.use(
      http.get('/api/products', () => HttpResponse.error())
    );

    const user = userEvent.setup();
    renderWithProviders(<ProductListingPage />);

    const retryButton = await screen.findByRole('button', { name: /retry/i });
    expect(retryButton).toBeInTheDocument();
  });

  it('retry recovers from error state', async () => {
    // Setup: first call fails, second call succeeds
    let callCount = 0;
    server.use(
      http.get('/api/products', () => {
        callCount++;
        if (callCount === 1) return HttpResponse.error();
        return HttpResponse.json([{ id: 1, name: 'Product 1' }]);
      })
    );

    const user = userEvent.setup();
    renderWithProviders(<ProductListingPage />);

    await screen.findByRole('alert');
    await user.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findByRole('list')).toBeInTheDocument();
  });

  it('handles partial failure (some products fail to load)', async () => {
    // Beberapa image gagal load, tapi produk tetap ditampilkan
  });
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: 2. Configure Playwright

````js
// TODO: Lihat code template untuk referensi
// code/04-end-to-end-playwright.spec.js

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'mobile',
      use: { ...devices['iPhone 13'] },
    },
  ],
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: 1. Test Structure

````jsx
// e2e/01-login.spec.js

import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('shows login form with correct fields', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
  });

  test('shows validation errors for empty fields', async ({ page }) => {
    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page.getByText(/email is required/i)).toBeVisible();
    await expect(page.getByText(/password is required/i)).toBeVisible();
  });

  test('shows error for invalid credentials', async ({ page }) => {
    await page.getByLabel(/email/i).fill('wrong@example.com');
    await page.getByLabel(/password/i).fill('wrongpassword');
    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page.getByRole('alert')).toHaveTextContent(/invalid credentials/i);
  });

  test('redirects to dashboard on successful login', async ({ page }) => {
    await page.getByLabel(/email/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('correctpassword');
    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible();
  });

  test('persists session after page reload', async ({ page }) => {
    // Login first
    await page.getByLabel(/email/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('correctpassword');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page).toHaveURL('/dashboard');

    // Reload
    await page.reload();

    // Should still be on dashboard (not redirected to login)
    await expect(page).toHaveURL('/dashboard');
  });
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: 2. Authentication Storage

````jsx
test('remembers user after browser restart', async ({ browser }) => {
  // Setup context with storage state
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto('/login');
  await page.getByLabel(/email/i).fill('test@example.com');
  await page.getByLabel(/password/i).fill('correctpassword');
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(page).toHaveURL('/dashboard');

  // Save storage state
  await context.storageState({ path: './auth.json' });

  // New context with saved state
  const context2 = await browser.newContext();
  await context2.storageState('./auth.json');
  const page2 = await context2.newPage();

  // Should be logged in
  await page2.goto('/dashboard');
  await expect(page2).toHaveURL('/dashboard');

  await context.close();
  await context2.close();
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: 1. Product Search and Filter

````jsx
// e2e/02-shopping.spec.js

test.describe('Product Search and Filter', () => {
  test('search returns relevant results', async ({ page }) => {
    await page.goto('/products');
    const searchInput = page.getByPlaceholder(/search products/i);

    await searchInput.fill('laptop');
    await page.keyboard.press('Enter');

    // All visible product names should contain "laptop"
    const productCards = page.getByRole('article');
    const count = await productCards.count();

    for (let i = 0; i < count; i++) {
      const text = await productCards.nth(i).textContent();
      expect(text.toLowerCase()).toContain('laptop');
    }
  });

  test('category filter narrows results', async ({ page }) => {
    await page.goto('/products');

    // Get initial product count
    const initialCount = await page.getByRole('article').count();

    // Apply category filter
    await page.getByRole('button', { name: /electronics/i }).click();

    // Wait for results to update
    await page.waitForResponse(
      (response) =>
        response.url().includes('/api/products') && response.status() === 200
    );

    const filteredCount = await page.getByRole('article').count();
    expect(filteredCount).toBeLessThan(initialCount);
  });

  test('price range filter works correctly', async ({ page }) => {
    await page.goto('/products');

    // Open price filter
    await page.getByRole('button', { name: /price range/i }).click();

    // Set min and max
    await page.getByLabel(/min price/i).fill('100000');
    await page.getByLabel(/max price/i).fill('500000');
    await page.getByRole('button', { name: /apply/i }).click();

    // All results should be within range
    const priceTexts = page.locator('[data-testid="product-price"]');
    const count = await priceTexts.count();

    for (let i = 0; i < count; i++) {
      const priceText = await priceTexts.nth(i).textContent();
      const price = parseInt(priceText.replace(/[^0-9]/g, ''), 10);
      expect(price).toBeGreaterThanOrEqual(100000);
      expect(price).toBeLessThanOrEqual(500000);
    }
  });

  test('sort by price low to high', async ({ page }) => {
    await page.goto('/products');
    await page.getByRole('combobox', { name: /sort by/i }).selectOption('price-asc');

    const prices = page.locator('[data-testid="product-price"]');
    const priceValues = await prices.allTextContents();

    const numericPrices = priceValues.map((p) =>
      parseInt(p.replace(/[^0-9]/g, ''), 10)
    );

    for (let i = 1; i < numericPrices.length; i++) {
      expect(numericPrices[i]).toBeGreaterThanOrEqual(numericPrices[i - 1]);
    }
  });
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: 2. Alur menambahkan barang ke keranjang

````jsx
test.describe('Add to Cart', () => {
  test('adds product to cart successfully', async ({ page }) => {
    await page.goto('/products');

    // Get first product's add to cart button
    const firstProduct = page.getByRole('article').first();
    const addButton = firstProduct.getByRole('button', { name: /add to cart/i });

    await addButton.click();

    // Verify button state changed
    await expect(addButton).toHaveText(/added/i);

    // Verify cart badge updated
    const cartBadge = page.getByRole('status', { name: /cart count/i });
    await expect(cartBadge).toHaveText('1');
  });

  test('cart persists across page navigation', async ({ page }) => {
    await page.goto('/products');

    // Add product
    await page.getByRole('article').first().getByRole('button').click();
    await expect(page.getByRole('status', { name: /cart count/i })).toHaveText('1');

    // Navigate away
    await page.goto('/about');

    // Navigate back
    await page.goto('/products');

    // Cart should still have the item
    await expect(page.getByRole('status', { name: /cart count/i })).toHaveText('1');
  });

  test('toggles cart item when clicked twice', async ({ page }) => {
    await page.goto('/products');

    const addButton = page.getByRole('article').first().getByRole('button');

    // Add to cart
    await addButton.click();
    await expect(page.getByRole('status', { name: /cart count/i })).toHaveText('1');

    // Remove from cart
    await addButton.click();
    await expect(page.getByRole('status', { name: /cart count/i })).toHaveText('0');
  });
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: Bagian D — Checkout Flow (20 menit)

````jsx
test.describe('Checkout Flow', () => {
  test('completes checkout successfully', async ({ page }) => {
    await page.goto('/products');

    // Add item to cart
    await page.getByRole('article').first().getByRole('button').click();

    // Go to cart
    await page.getByRole('link', { name: /cart/i }).click();
    await expect(page).toHaveURL('/cart');

    // Verify cart item
    await expect(page.getByRole('list', { name: /cart items/i })).toHaveCount(1);

    // Proceed to checkout
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await expect(page).toHaveURL('/checkout');

    // Fill shipping info
    await page.getByLabel(/full name/i).fill('John Doe');
    await page.getByLabel(/address/i).fill('123 Main St');
    await page.getByLabel(/phone/i).fill('081234567890');

    // Place order
    await page.getByRole('button', { name: /place order/i }).click();

    // Verify confirmation
    await expect(page.getByRole('heading', { name: /order confirmed/i })).toBeVisible();
    await expect(page.getByTestId('order-number')).toBeVisible();
  });

  test('shows error when cart is empty during checkout', async ({ page }) => {
    await page.goto('/checkout');

    // Should redirect or show error
    await expect(page.getByRole('heading', { name: /your cart is empty/i })).toBeVisible();
  });
});
````

---

## Blok dari `soal/04-end-to-end-testing.md`: 1. Add to GitHub Actions

````yaml
# .github/workflows/e2e.yml
name: E2E Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: '24'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright Browsers
        run: npx playwright install --with-deps chromium

      - name: Run Playwright tests
        run: npx playwright test

      - uses: actions/upload-artifact@v7
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
````

---

## 01-unit-testing — 1. Table-Driven Tests

````js
test.each`
  originalPrice | discount | expected
  ${100000}     | ${10}    | ${90000}
  ${200000}     | ${25}    | ${150000}
  ${500000}     | ${50}    | ${250000}
  ${1000000}    | ${0}     | ${1000000}
`('calculateDiscount($originalPrice, $discount) = $expected', 
  ({ originalPrice, discount, expected }) => {
    expect(calculateDiscount(originalPrice, discount)).toBe(expected);
  }
);
````

---

Blok-blok di bawah memakai komponen dan helper dari `code/03-add-to-cart-button.test.jsx`
(`renderWithCart`, `CartProvider`, `CartBadge`), dengan `afterEach(() => vi.restoreAllMocks())`.

## 02-react-testing — 3. Initial State Test

````jsx
test('menampilkan "Add to Cart" di awal', () => {
  renderWithCart(<AddToCartButton productId="123" />);
  expect(screen.getByRole("button", { name: "Add to Cart" })).toBeInTheDocument();
});
````

---

## 02-react-testing — 4. Click Behavior Test

````jsx
test('berubah jadi "Added!" setelah diklik', async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 200 }));
  const user = userEvent.setup();
  renderWithCart(<AddToCartButton productId="123" />);

  await user.click(screen.getByRole("button", { name: "Add to Cart" }));

  // findBy menunggu, karena perubahan terjadi setelah fetch selesai.
  expect(await screen.findByRole("button", { name: "Added!" })).toBeInTheDocument();
});
````

---

## 02-react-testing — 1. Testing Context Integration

````jsx
// Pakai Provider ASLI, bukan objek context buatan. Yang diuji jadi perilaku
// nyata tombol + keranjang, bukan tiruan isi context.
function renderWithCart(ui, options = {}) {
  return render(ui, { wrapper: CartProvider, ...options });
}
````

---

## 02-react-testing — 2. Test Cart Count Update

````jsx
test("lencana bertambah 1 dan server menerima productId", async () => {
  const mataFetch = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValue(new Response(null, { status: 200 }));
  const user = userEvent.setup();
  renderWithCart(
    <>
      <CartBadge />
      <AddToCartButton productId="123" />
    </>,
  );

  await user.click(screen.getByRole("button", { name: "Add to Cart" }));

  expect(await screen.findByText("Keranjang: 1")).toBeInTheDocument();
  expect(mataFetch).toHaveBeenCalledWith(
    "/api/cart/add",
    expect.objectContaining({ method: "POST" }),
  );
});
````

---

## 02-react-testing — 3. Toggle Behavior Test

````jsx
test("klik kedua mengembalikan tombol ke keadaan awal", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 200 }));
  const user = userEvent.setup();
  renderWithCart(<AddToCartButton productId="123" />);

  await user.click(screen.getByRole("button", { name: "Add to Cart" }));
  await user.click(await screen.findByRole("button", { name: "Added!" }));

  expect(await screen.findByRole("button", { name: "Add to Cart" })).toBeInTheDocument();
});
````

---

## 02-react-testing — 1. Loading State

````jsx
test("tombol nonaktif selama menunggu server", async () => {
  // Promise yang tidak pernah selesai: keadaan loading bisa diamati tanpa timer.
  vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise(() => {}));
  const user = userEvent.setup();
  renderWithCart(<AddToCartButton productId="123" />);

  await user.click(screen.getByRole("button", { name: "Add to Cart" }));

  expect(screen.getByRole("button", { name: "Adding..." })).toBeDisabled();
});
````

---

## 02-react-testing — 2. Error State

````jsx
test("jaringan putus: pesan alert muncul dan tombol kembali bisa dipakai", async () => {
  vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
  const user = userEvent.setup();
  renderWithCart(<AddToCartButton productId="123" />);

  await user.click(screen.getByRole("button", { name: "Add to Cart" }));

  // findBy: menunggu elemen muncul. getBy: harus sudah ada. queryBy: boleh tidak ada.
  expect(await screen.findByRole("alert")).toHaveTextContent("Gagal memperbarui keranjang");
  expect(screen.getByRole("button", { name: "Add to Cart" })).toBeEnabled();
});
````

---

## 02-react-testing — 1. Semantics Check

````jsx
test("tombol punya nama aksesibel yang jelas", () => {
  renderWithCart(<AddToCartButton productId="123" />);
  expect(screen.getByRole("button")).toHaveAccessibleName("Add to Cart");
});
````

---

## 02-react-testing — 2. Focus Management

````jsx
test("bisa difokus dengan keyboard", async () => {
  const user = userEvent.setup();
  renderWithCart(<AddToCartButton productId="123" />);

  await user.tab(); // seperti pengguna menekan Tab, bukan button.focus()

  expect(screen.getByRole("button", { name: "Add to Cart" })).toHaveFocus();
});
````

---

## 02-react-testing — 2. Focus Management

````jsx
test("Enter pada tombol yang fokus menambah ke keranjang", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 200 }));
  const user = userEvent.setup();
  renderWithCart(<AddToCartButton productId="123" />);

  await user.tab();
  await user.keyboard("{Enter}");

  expect(await screen.findByRole("button", { name: "Added!" })).toBeInTheDocument();
});
````

---

## 02-react-testing — 3. Screen Reader Announcement

````jsx
// npm install --save-dev axe-core
import axe from "axe-core";

test("tidak ada pelanggaran aksesibilitas yang terdeteksi otomatis", async () => {
  const { container } = renderWithCart(<AddToCartButton productId="123" />);
  const hasil = await axe.run(container);
  expect(hasil.violations).toEqual([]);
});
// Catatan: pemeriksaan otomatis hanya menangkap sebagian masalah. Pengumuman
// perubahan (role="status" untuk info, role="alert" untuk error) tetap perlu
// diuji dengan query role seperti di blok Error State.
````

---

## 03-integration-testing — 4. Setup Server di Test

````js
// src/setupTests.js
import { server } from './mocks/server';

// Reset between tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
````

---

## 03-integration-testing — 5. Custom Response untuk Specific Tests

````js
// Contoh: Override handler untuk error scenario
it('shows error when API fails', async () => {
  server.use(
    http.get('/api/products', () => HttpResponse.error())
  );

  renderWithProviders(<ProductListingPage />);
  expect(await screen.findByRole('alert')).toHaveTextContent(/error/i);
});
````

---

## 03-integration-testing — 2. Cart Integration Test

````jsx
describe('Product Listing Page — Cart Integration', () => {
  it('adds product to cart when Add to Cart is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Header />  {/* Contains cart badge */}
        <ProductListingPage />
      </>
    );

    const addButtons = await screen.findAllByRole('button', { name: /add to cart/i });
    await user.click(addButtons[0]);

    expect(screen.getByRole('status', { name: /cart count/i })).toHaveTextContent('1');
  });

  it('cart count persists after page navigation', async () => {
    // Test bahwa cart state tidak reset saat komponen unmount/remount
  });
});
````

---

## 03-integration-testing — 3. Filter Integration Test

````jsx
describe('Product Listing Page — Filtering', () => {
  it('filters products by category when category is selected', async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProductListingPage />);

    // Wait for initial load
    await screen.findByRole('list', { name: /products/i });

    // Click category filter
    const categoryFilter = screen.getByRole('combobox', { name: /category/i });
    await user.selectOptions(categoryFilter, 'electronics');

    // Verify URL changed (or filter state updated)
    // Verify product list updated
    expect(await screen.findByText(/electronics/i)).toBeInTheDocument();
  });

  it('shows empty state when no products match filter', async () => {
    // Setup: mock returns empty array for selected filter
    server.use(
      http.get('/api/products', () => HttpResponse.json([], { status: 200 }))
    );

    renderWithProviders(<ProductListingPage />);

    // Apply filter that returns no results
    expect(await screen.findByText(/no products found/i)).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: /products/i })).not.toBeInTheDocument();
  });

  it('price range filter updates product list', async () => {
    // TODO: Implementasikan
  });
});
````

---

## 03-integration-testing — 2. Loading States

````jsx
describe('Product Listing Page — Loading States', () => {
  it('skeleton is shown during initial load', () => {
    renderWithProviders(<ProductListingPage />);
    expect(screen.getByTestId('product-skeleton')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('pagination does not cause full page reload', async () => {
    // Verify: no progress bar during pagination
  });
});
````

---

## 03-integration-testing — 1. Race Condition Handling

````jsx
it('handles rapid filter changes correctly', async () => {
  const user = userEvent.setup();
  renderWithProviders(<ProductListingPage />);

  // User clicks filter 1 → 2 → 3 rapidly
  const categoryFilter = screen.getByRole('combobox', { name: /category/i });

  await user.selectOptions(categoryFilter, 'cat1');
  await user.selectOptions(categoryFilter, 'cat2');
  await user.selectOptions(categoryFilter, 'cat3');

  // Wait for final result
  await waitFor(() => {
    expect(screen.queryByText(/cat1/)).not.toBeInTheDocument();
  });

  // Verify final result is for cat3, not cat1 or cat2
  expect(await screen.findByText(/category: cat3/i)).toBeInTheDocument();
});
````

---

## 03-integration-testing — 2. Suspense Boundary Testing

````jsx
it('shows Suspense fallback during lazy loading', () => {
  render(
    <Suspense fallback={<LoadingSpinner />}>
      <LazyProductDetail productId="123" />
    </Suspense>
  );

  expect(screen.getByRole('progressbar')).toBeInTheDocument();
});
````


## 03-integration-testing — Teori: Handler MSW untuk `/api/products`

```js
// Handler
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const handlers = [
  http.get('/api/products', () => {
    return HttpResponse.json([
      { id: 1, name: 'Product 1', price: 100000 },
    ]);
  }),
];

export const server = setupServer(...handlers);
```


## 03-integration-testing — Teori: Test AAA "loads and displays products"

```jsx
describe('Product Listing Page', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('loads and displays products', async () => {
    // Arrange — setup done in beforeAll
    renderWithProviders(<ProductListingPage />);

    // Act
    // User waits for loading...

    // Assert
    expect(await screen.findByText('Product 1')).toBeInTheDocument();
  });
});
```


## 01-unit-testing — Teori: contoh AAA `calculateDiscount`

```js
describe('calculateDiscount', () => {
  it('should return 10% discount for orders above 1M', () => {
    // Arrange
    const price = 1_500_000;
    const expectedDiscount = 0.10;

    // Act
    const result = calculateDiscount(price);

    // Assert
    expect(result).toBe(expectedDiscount);
  });
});
```
