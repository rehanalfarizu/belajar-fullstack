#!/bin/bash
# ============================================
# SOAL 01: Workflow Git Dasar
# ============================================
# LATIHAN: Inisialisasi repo, add, commit, push
# ============================================

# Langkah 1. Buat folder baru
# cd ~/Documents
# mkdir latihan-git-pertama
# cd latihan-git-pertama

# Langkah 2. Inisialisasi Git
# git init

# Langkah 3. Buat file README.md
# cat > README.md << 'EOF'
# # Latihan Git Pertama
# Repository ini adalah latihan untuk memahami dasar-dasar Git.
# EOF

# Langkah 4. Cek status (seharusnya untracked)
# git status

# Langkah 5. Add ke staging
# git add README.md

# Langkah 6. Cek status (seharusnya staged)
# git status

# Langkah 7. Commit
# git commit -m "feat: file README pertama"

# Langkah 8. Lihat log
# git log --oneline

# Langkah 9. Hubungkan ke GitHub (ganti USERNAME)
# git remote add origin https://github.com/USERNAME/latihan-git-pertama.git

# Langkah 10. Push
# git push -u origin main

echo "=== Langkah selesai ==="
echo "Buka GitHub, cek repository — file README.md sudah muncul!"