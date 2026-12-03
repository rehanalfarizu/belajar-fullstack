// Dijalankan sebelum setiap file uji: menambah pemeriksaan seperti toBeInTheDocument().
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());
