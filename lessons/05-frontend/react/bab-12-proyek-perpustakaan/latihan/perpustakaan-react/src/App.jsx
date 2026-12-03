import { Routes, Route } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<h1>Perpustakaan Amikom</h1>} />
    </Routes>
  );
}
