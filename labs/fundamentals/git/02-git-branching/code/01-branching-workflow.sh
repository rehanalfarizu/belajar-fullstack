#!/bin/bash
# ============================================
# SOAL 01: Git Branching Workflow
# ============================================
# LATIHAN: Buat branch, edit, merge, hapus
# ============================================

# Langkah 1. Setup repo (jika belum ada)
# mkdir ~/repo-branch && cd ~/repo-branch
# git init
# echo "# Repo Branching" > README.md
# git add . && git commit -m "feat: README pertama"

# Langkah 2. Lihat branch saat ini
# git branch

# Langkah 3. Buat branch baru
# git branch feature/profil

# Langkah 4. Pindah ke branch baru
# git checkout feature/profil
# git switch feature/profil  # alternatif modern

# Langkah 5. Buat file di branch baru
# cat > profil.html << 'EOF'
# <!DOCTYPE html>
# <html lang="id">
# <head>
#   <meta charset="UTF-8">
#   <title>Halaman Profil</title>
# </head>
# <body>
#   <h1>Halaman Profil</h1>
#   <p>Ini adalah halaman profil saya.</p>
# </body>
# </html>
# EOF

# Langkah 6. Add + Commit
# git add profil.html
# git commit -m "feat: halaman profil"

# Langkah 7. Kembali ke main
# git checkout main
# git switch main

# Langkah 8. Merge branch ke main
# git merge feature/profil

# Langkah 9. Hapus branch
# git branch -d feature/profil

# Langkah 10. Verifikasi
# git branch
# ls  # profil.html seharusnya ada di main

echo "=== Branching workflow selesai ==="