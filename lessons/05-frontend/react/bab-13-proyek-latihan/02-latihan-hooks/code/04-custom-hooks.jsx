// ============================================================
// FILE: 02-latihan-hooks/code/04-custom-hooks.jsx
// MATERI: Custom Hooks — useLocalStorage, useDebounce, usePrevious (soal/04-custom-hooks.md)
// ============================================================
import { useState, useEffect, useRef, useMemo } from "react";

// ============================================================
// TODO: useLocalStorage
// ============================================================
// ============================================================

function useLocalStorage(key, initialValue) {
  // TODO: Implementasikan useLocalStorage seperti di atas
  const [value, setValue] = useState(initialValue);
  return [value, setValue];
}

// ============================================================
// TODO: useDebounce
// ============================================================
// ============================================================

function useDebounce(value, delay = 500) {
  // TODO: Implementasikan useDebounce seperti di atas
  return value;
}

// ============================================================
// TODO: usePrevious
// ============================================================
// ============================================================

function usePrevious(value) {
  // TODO: Implementasikan usePrevious seperti di atas
  const ref = useRef();
  ref.current = value;
  return ref.current;
}

// ============================================================
// TODO: useIntersectionObserver
// ============================================================
// ============================================================

function useIntersectionObserver(options = {}) {
  // TODO: Implementasikan useIntersectionObserver
  const ref = useRef(null);
  return [ref, false];
}

// ============================================================
// TODO: useMediaQuery
// ============================================================
// ============================================================

function useMediaQuery(query) {
  // TODO: Implementasikan useMediaQuery
  return false;
}

// ============================================================
// TODO: useOnClickOutside
// ============================================================
// ============================================================

function useOnClickOutside(ref, handler) {
  // TODO: Implementasikan useOnClickOutside seperti di atas
}

// ============================================================
// DEMO COMPONENTS
// ============================================================

// --- Demo: useLocalStorage (Theme Toggle) ---
export function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage("app-theme", "light");

  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  // TODO: useEffect untuk apply className ke <html>
  // useEffect(() => {
  //   document.documentElement.setAttribute("data-theme", theme);
  // }, [theme]);

  return (
    <div className="theme-toggle">
      <p>Theme: {theme}</p>
      <button onClick={toggleTheme}>Ganti tema</button>
    </div>
  );
}

// --- Demo: useDebounce untuk pencarian melalui API ---
export function DebouncedSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // TODO: gunakan useDebounce(query, 300)
  // const debouncedQuery = useDebounce(query, 300);

  // TODO: useEffect untuk fetch saat debouncedQuery berubah
  // TODO(human): tulis sendiri. Baca deskripsi di folder soal/ dan petunjuk di atas.

  return (
    <div className="debounced-search">
      {/* TODO: Search input */}
      {/* TODO: Loading indicator */}
      {/* TODO: Results list */}
    </div>
  );
}

// --- Demo: usePrevious (Value Delta) ---
export function ValueDelta() {
  const [value, setValue] = useState(0);
  const previousValue = usePrevious(value);
  const delta = value - (previousValue ?? 0);

  return (
    <div className="value-delta">
      <input type="number" value={value} onChange={e => setValue(Number(e.target.value))} />
      <p>Current: {value}</p>
      <p>Nilai sebelumnya: {previousValue ?? "N/A"}</p>
      <p>Delta: <span style={{ color: delta >= 0 ? "green" : "red" }}>{delta >= 0 ? "+" : ""}{delta}</span></p>
    </div>
  );
}

// --- Demo: useIntersectionObserver (Lazy reveal) ---
export function LazyReveal() {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.3 });

  return (
    <div className="lazy-reveal">
      <div style={{ height: "200px", background: "#f3f4f6" }}>Gulir ke bawah…</div>
      <div
        ref={ref}
        style={{
          height: "200px",
          background: isIntersecting ? "#22c55e" : "#e5e7eb",
          transition: "background 0.3s",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "24px",
        }}
      >
        {isIntersecting ? "I am visible!" : "Scroll to reveal me"}
      </div>
    </div>
  );
}

// --- Demo: useMediaQuery (Responsive) ---
export function ResponsiveLayout() {
  const isLarge = useMediaQuery("(min-width: 768px)");

  return (
    <div className="responsive-layout">
      <p>Viewport: {isLarge ? "Desktop (>= 768px)" : "Mobile (< 768px)"}</p>
      {isLarge ? (
        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ flex: 1, padding: "20px", background: "#e5e7eb" }}>Sidebar</div>
          <div style={{ flex: 2, padding: "20px" }}>Konten utama</div>
        </div>
      ) : (
        <div>
          <div style={{ padding: "20px", background: "#e5e7eb", marginBottom: "10px" }}>Konten utama (tersusun vertikal)</div>
          <div style={{ padding: "20px", background: "#e5e7eb" }}>Bilah samping (tersusun vertikal)</div>
        </div>
      )}
    </div>
  );
}

// --- Demo: useOnClickOutside (Dropdown) ---
export function DropdownDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // TODO: useOnClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <div className="dropdown-demo">
      <button onClick={() => setIsOpen(prev => !prev)}>Buka atau tutup menu</button>
      {isOpen && (
        <div ref={dropdownRef} style={{ border: "1px solid #ccc", padding: "10px", marginTop: "5px" }}>
          <p>Option 1</p>
          <p>Option 2</p>
          <p>Option 3</p>
        </div>
      )}
      <p>Klik di luar menu untuk menutupnya</p>
    </div>
  );
}