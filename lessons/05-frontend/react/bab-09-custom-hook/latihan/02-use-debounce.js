/*
  React Bab 9 · Level 2: useDebounce

  Export useDebounce(nilai, ms = 300) yang mengembalikan nilai yang sama, tapi baru berubah
  setelah nilai tidak berubah selama ms milidetik. Lalu tulis ulang bab 6 Level 3 di kepalamu:
  efeknya kini cukup bergantung pada useDebounce(kata).

  Uji dari folder kelas-react:
    npm run uji -- bab-09-custom-hook/latihan/02-use-debounce.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { useEffect, useState } from "react";

export function useDebounce(nilai, ms = 300) {
  return nilai;
}
