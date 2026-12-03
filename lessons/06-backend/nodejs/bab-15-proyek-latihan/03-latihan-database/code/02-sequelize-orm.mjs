/**
 * ============================================================
 * LATIHAN 3.2: Sequelize ORM
 * ============================================================
 * Materi  : Database dan ORM
 * Tujuan  : Mendefinisikan model dan relasi menggunakan Sequelize,
 *           melakukan sync database, dan operasi CRUD via ORM.
 *
 * Persyaratan:
 * - Inisialisasi Sequelize dengan koneksi PostgreSQL
 * - Model User (name, email, password) dan Post (title, content, userId)
 * - Relasi User.hasMany(Post) dan Post.belongsTo(User)
 * - sync() untuk membuat tabel
 * - Buat 2 user, masing-masing punya 2 post
 * - Ambil data dengan eager loading (include)
 *
 * Paket   : sequelize dan pg (sudah ada di package.json bab ini)
 * Jalankan: node --env-file=.env 03-latihan-database/code/02-sequelize-orm.mjs
 * ============================================================
 */

import { Sequelize, DataTypes } from "sequelize";

// ============================================================
// KONEKSI SEQUELIZE
// TODO(human): Buat instance Sequelize dari DATABASE_URL
// const sequelize = new Sequelize(process.env.DATABASE_URL, { logging: false });

// ============================================================
// DEFINISI MODEL: User
// TODO(human): sequelize.define('User', { ... })
// name: DataTypes.STRING, email: DataTypes.STRING (unique), password: DataTypes.STRING

// ============================================================
// DEFINISI MODEL: Post
// TODO(human): sequelize.define('Post', { ... })
// title: DataTypes.STRING, content: DataTypes.TEXT, userId: DataTypes.INTEGER

// ============================================================
// RELASI
// TODO(human): User.hasMany(Post, { foreignKey: 'userId' })
// TODO(human): Post.belongsTo(User, { foreignKey: 'userId' })

// ============================================================
// FUNGSI: Sync Database
// TODO(human): await sequelize.sync({ force: true })
// AWAS: force: true MENGHAPUS tabel User dan Post lalu membuatnya ulang.
// Hanya untuk latihan. Di proyek sungguhan, skema diubah lewat migrasi.
// console.log('Database tersinkronisasi.');

// ============================================================
// FUNGSI: Buat Data
// TODO(human): await User.bulkCreate([...]) untuk 2 user
// TODO(human): await Post.bulkCreate([...]) untuk 4 post (masing-masing user 2 post)
// console.log('User dan Post berhasil dibuat.');

// ============================================================
// FUNGSI: Ambil Data dengan Eager Loading
// TODO(human): const users = await User.findAll({ include: Post })
// console.log semua data user + posts

// ============================================================
// MAIN
// TODO(human): tulis main() sesuai soal

// main().catch(err => { console.error('Error:', err); process.exit(1); });

// ============================================================
// KELUARAN YANG DIHARAPKAN:
// ============================================================
// Database tersinkronisasi.
// User dan Post berhasil dibuat.
//
// Data dengan relasi:
// { name: "Budi", posts: [ { title: "Post1 Budi" }, { title: "Post 2 Budi" } ] }
// { name: "Siti",  posts: [ { title: "Post 1 Siti" }, { title: "Post 2 Siti" } ] }
// ============================================================
