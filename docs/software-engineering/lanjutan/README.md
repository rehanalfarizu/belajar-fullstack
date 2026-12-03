# Level 5 — Rekayasa perangkat lunak lanjutan

Di level ini kamu membuktikan bahwa sistem dapat diukur, diamankan, dan
dioperasikan saat beban meningkat atau layanan gagal. Catat keputusan desainmu,
uji hasilnya, dan latih langkah pemulihan.

## Urutan materi

1. Pelajari Actions di React 19, prop `ref`, pembaruan antarmuka sebelum server
   mengonfirmasi hasil (*optimistic UI*), dan pemisahan data server dari keadaan
   antarmuka. [React modern](../../frontend/react/modern/README.md)
2. Ukur waktu eksekusi dan penggambaran antarmuka, periksa lalu lintas jaringan
   serta ukuran aset, dan gunakan Core Web Vitals untuk menilai pengalaman
   pengguna. [Performa](../../frontend/performa/README.md)
3. Latih uji unit, integrasi, kontrak, komponen, dan alur pengguna dari awal
   hingga akhir (*end-to-end*). [Pengujian](../pengujian/README.md)
4. Buat image, yaitu paket yang dipakai untuk menjalankan container. Pelajari
   pembuatan image bertahap, Compose, dan keamanan container. [Docker](../../../lessons/13-devops/docker/README.md)
5. Otomatiskan integrasi dan penyiapan rilis (CI/CD), termasuk syarat kelulusan
   uji, hasil build, penerapan, dan pemulihan versi. [CI/CD](../../../lessons/13-devops/ci-cd/README.md)
6. Kelola koneksi, kelompok pelanggan (*room*), pengiriman pesan, penambahan
   server untuk menambah kapasitas, dan pemulihan saat koneksi gagal. [WebSocket](../../backend/websocket/README.md)
7. Tetapkan kebutuhan, kapasitas, konsistensi data, dan kompromi saat sistem
   perlu menangani beban tambahan. [Desain sistem](../../architecture/desain-sistem/README.md)
8. Amati kondisi layanan melalui log, metrik, dan jejak permintaan. Tetapkan
   ukuran tingkat layanan (SLI) dan targetnya (SLO), lalu latih penanganan
   insiden. [Observabilitas dan keandalan](../../../lessons/13-devops/operasi/README.md)
9. Pelajari pemodelan ancaman, keamanan dependensi, pemisahan data antarpelanggan,
   pemalsuan permintaan dari sisi server (SSRF), kriptografi, dan respons
   insiden. [Keamanan lanjutan](../../cybersecurity/lanjutan/README.md)

## Praktikum yang tersedia

Kerjakan berurutan dari 01 sampai 07.

- [React lanjutan](../../../labs/frontend/react-lanjutan/README.md)
- [Performa](../../../labs/frontend/performa/README.md)
- [Pengujian](../../../labs/frontend/pengujian/README.md)
- [Docker](../../../labs/infrastructure/docker/README.md)
- [CI/CD](../../../labs/infrastructure/ci-cd/README.md)
- [WebSocket](../../../labs/backend/websocket/README.md)
- [Desain sistem](../../../labs/systems/desain-sistem/README.md)
- [Pemecahan masalah mandiri](../../../assessments/rekayasa-lanjutan.md)
- [Proyek akhir](../../../projects/advanced/toko-daring/README.md)
- [Alat yang perlu dipasang](../../../tools/rekayasa-lanjutan/README.md)
- [Tutorial langkah demi langkah](../tutorial/README.md)

## Kriteria penyelesaian

- Catat kebutuhan dan keputusan arsitektur.
- Lulus pemeriksaan tipe dan analisis statis, uji unit dan integrasi, serta satu uji alur pengguna dari awal hingga akhir.
- Validasi masukan saat data masuk dari sumber yang belum dipercaya. Uji pemeriksaan hak akses.
- Pastikan migrasi basis data bisa dijalankan dan dikembalikan dengan aman.
- Jalankan container dengan akun selain `root` jika memungkinkan.
- Pakai hasil build dari CI yang sama di semua lingkungan.
- Sediakan pemeriksaan kondisi dan kesiapan layanan, log terstruktur, metrik, dan pengenal permintaan.
- Simulasikan pemantauan SLO, peringatan, prosedur penanganan insiden, pencadangan dan pemulihan data, serta pemulihan versi.
- Buktikan target kapasitas dengan uji beban.
- Tulis README yang cukup rinci agar pengembang baru dapat menjalankan proyek.

Minta orang lain meninjau hasilmu. Jelaskan kompromi yang kamu pilih dan
tanggapi bukti yang bertentangan dengan keputusanmu.
