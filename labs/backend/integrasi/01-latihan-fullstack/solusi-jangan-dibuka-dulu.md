# Solusi — JANGAN DIBUKA DULU
> **Stop.** File ini berisi jawaban lengkap latihan di folder ini. Kalau kamu buka sekarang, otakmu cuma belajar *membaca* jawaban, bukan *menemukannya*.
>
> Buka hanya setelah:
>
> 1. kamu sudah mencoba sendiri minimal 30 menit,
> 2. kamu sudah menulis di jurnal apa yang kamu coba dan di mana macetnya,
> 3. versimu sudah jalan (atau kamu benar-benar buntu setelah mengikuti tangga "Petunjuk Kalau Macet" di `TUGAS.md`).
>
> Setelah membuka: **jangan salin**. Tutup file ini, ketik ulang dari ingatan, lalu bandingkan keputusan desainnya dengan punyamu dan catat bedanya.
Isi di bawah adalah kode asli starter sebelum dikosongkan, utuh tanpa diubah. Kode lama itu mengandung komentar `SOLUSI`, `Full Implementation`, atau fungsi `working*` — semuanya jawaban.

---

## `code/03a-rest-api-crud.mjs`

````js
// ============================================================
// SOAL 02 — REST API CRUD Implementation
// ============================================================
// Install: npm install express cors
// Jalankan backend: node code/03a-rest-api-crud.mjs
// Install frontend: npm create vite@latest client -- --template react
// Jalankan frontend: cd client && npm install && npm run dev
// ============================================================

// ============================================================
// BACKEND: Node.js + Express — Full CRUD Posts API
// ============================================================
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

const PORT = process.env.PORT || 3001;

// In-memory database
let posts = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Judul Post ${i + 1}`,
  content: `Ini adalah konten untuk post ke-${i + 1}. Menarik dan informatif untuk pembaca.`,
  author: `Author ${(i % 3) + 1}`,
  authorId: (i % 3) + 1,
  status: i % 5 === 0 ? 'draft' : 'published',
  tags: ['tech', 'life', 'tutorial'].slice(i % 3, (i % 3) + 1),
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  likes: Math.floor(Math.random() * 50),
}));
let nextId = 21;

// ============================================================
// HELPERS
// ============================================================

// TODO(human): errorResponse(code, message, statusCode)
// ============================================================
// SOLUSI:
function errorResponse(code, message, statusCode = 400) {
  return { error: { code, message }, statusCode };
}
// ============================================================

// TODO(human): successResponse(data, message = null)
// ============================================================
// SOLUSI:
function successResponse(data, message = null) {
  return message ? { data, message } : { data };
}
// ============================================================

// ============================================================
// CRUD ENDPOINTS
// ============================================================

// TODO(human): GET /api/posts — list all posts (paginated)
// Query params: page (default 1), limit (default 10, max 50)
// Query params: status (optional: 'published' | 'draft')
// Return: { data: [...], meta: { page, limit, total, totalPages } }
// ============================================================
// SOLUSI:
// app.get('/api/posts', (req, res) => {
//   const page = parseInt(req.query.page) || 1;
//   const limit = Math.min(parseInt(req.query.limit) || 10, 50);
//   const status = req.query.status;
//
//   let filtered = posts;
//   if (status) filtered = posts.filter(p => p.status === status);
//
//   const total = filtered.length;
//   const totalPages = Math.ceil(total / limit);
//   const start = (page - 1) * limit;
//   const data = filtered.slice(start, start + limit);
//
//   res.json({ data, meta: { page, limit, total, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 } });
// });
// ============================================================

// TODO(human): GET /api/posts/:id — single post detail
// Return 404 if not found
// Return: { data: post }
// ============================================================
// SOLUSI:
// app.get('/api/posts/:id', (req, res) => {
//   const post = posts.find(p => p.id === parseInt(req.params.id));
//   if (!post) return res.status(404).json(errorResponse('NOT_FOUND', 'Post tidak ditemukan', 404));
//   res.json(successResponse(post));
// });
// ============================================================

// TODO(human): POST /api/posts — create new post
// Body: { title (required, min 5), content (required, min 20), author (required), tags? }
// Status default: 'draft'
// Return 201 with created post
// ============================================================
// SOLUSI:
// app.post('/api/posts', (req, res) => {
//   const { title, content, author, tags } = req.body ?? {};
//   const errors = [];
//   if (!title || title.length < 5) errors.push({ field: 'title', message: 'Title minimal 5 karakter' });
//   if (!content || content.length < 20) errors.push({ field: 'content', message: 'Content minimal 20 karakter' });
//   if (!author) errors.push({ field: 'author', message: 'Author wajib diisi' });
//   if (errors.length > 0) return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Validasi gagal', 400));
//
//   const newPost = { id: nextId++, title, content, author, authorId: 1, tags: tags || [], status: 'draft', createdAt: new Date().toISOString(), likes: 0 };
//   posts.unshift(newPost);
//   res.status(201).json(successResponse(newPost, 'Post berhasil dibuat'));
// });
// ============================================================

// TODO(human): PUT /api/posts/:id — update post (full replace)
// Body: { title?, content?, author?, status?, tags? }
// Return 404 if not found
// Return 200 with updated post
// ============================================================
// SOLUSI:
// app.put('/api/posts/:id', (req, res) => {
//   const idx = posts.findIndex(p => p.id === parseInt(req.params.id));
//   if (idx === -1) return res.status(404).json(errorResponse('NOT_FOUND', 'Post tidak ditemukan', 404));
//   const { title, content, author, status, tags } = req.body ?? {};
//   if (title !== undefined && title.length < 5) return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Title minimal 5 karakter'));
//   if (content !== undefined && content.length < 20) return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Content minimal 20 karakter'));
//   if (status && !['draft', 'published'].includes(status)) return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Status harus draft atau published'));
//
//   posts[idx] = { ...posts[idx], ...(title && { title }), ...(content && { content }), ...(author && { author }), ...(status && { status }), ...(tags && { tags }), updatedAt: new Date().toISOString() };
//   res.json(successResponse(posts[idx]));
// });
// ============================================================

// TODO(human): PATCH /api/posts/:id — partial update
// Body: { status } (only allow updating status in this version)
// Return 404 if not found
// Return 200 with updated post
// ============================================================
// SOLUSI:
// app.patch('/api/posts/:id', (req, res) => {
//   const idx = posts.findIndex(p => p.id === parseInt(req.params.id));
//   if (idx === -1) return res.status(404).json(errorResponse('NOT_FOUND', 'Post tidak ditemukan', 404));
//   const { status } = req.body ?? {};
//   if (!status || !['draft', 'published'].includes(status)) return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Status harus draft atau published'));
//   posts[idx] = { ...posts[idx], status, updatedAt: new Date().toISOString() };
//   res.json(successResponse(posts[idx]));
// });
// ============================================================

// TODO(human): DELETE /api/posts/:id — delete post
// Return 404 if not found
// Return 200 with { message: 'Post berhasil dihapus' }
// ============================================================
// SOLUSI:
// app.delete('/api/posts/:id', (req, res) => {
//   const idx = posts.findIndex(p => p.id === parseInt(req.params.id));
//   if (idx === -1) return res.status(404).json(errorResponse('NOT_FOUND', 'Post tidak ditemukan', 404));
//   posts.splice(idx, 1);
//   res.json({ message: 'Post berhasil dihapus' });
// });
// ============================================================

// TODO(human): GET /api/posts/search — search posts
// Query: ?q=keyword (search in title)
// Query: ?status=published|draft
// Return: { data: [...], meta: { query, total } }
// ============================================================
// SOLUSI:
// app.get('/api/posts/search', (req, res) => {
//   const q = (req.query.q || '').toLowerCase();
//   const status = req.query.status;
//   let results = posts;
//   if (q) results = results.filter(p => p.title.toLowerCase().includes(q));
//   if (status) results = results.filter(p => p.status === status);
//   res.json({ data: results, meta: { query: { q, status }, total: results.length } });
// });
// ============================================================

app.get('/api/health', (req, res) => res.json({ status: 'ok', totalPosts: posts.length }));

app.listen(PORT, () => {
  console.log(`CRUD API server running at http://localhost:${PORT}`);
  console.log('Endpoints: GET|POST /api/posts, GET|PUT|PATCH|DELETE /api/posts/:id');
  console.log('Query params: ?page=1&limit=10&status=published&q=keyword');
});


// ============================================================
// FRONTEND: React — CRUD Posts UI
// ============================================================

// TODO(human): src/api/postsClient.js — axios client
// ============================================================
// SOLUSI:
// import axios from 'axios';
//
// const http = axios.create({ baseURL: 'http://localhost:3001/api', timeout: 5000 });
//
// http.interceptors.response.use(res => res, err => {
//   const msg = err.response?.data?.error?.message || err.response?.data?.error || err.message;
//   return Promise.reject(new Error(msg));
// });
//
// export const postsClient = {
//   getAll: (params) => http.get('/posts', { params }),
//   getOne: (id) => http.get(`/posts/${id}`),
//   create: (data) => http.post('/posts', data),
//   update: (id, data) => http.put(`/posts/${id}`, data),
//   patchStatus: (id, status) => http.patch(`/posts/${id}`, { status }),
//   delete: (id) => http.delete(`/posts/${id}`),
//   search: (q, status) => http.get('/posts/search', { params: { q, status } }),
// };
// ============================================================

// TODO(human): src/pages/PostsPage.jsx — list posts dengan pagination
// ============================================================
// SOLUSI:
// import { useState, useEffect } from 'react';
// import { postsClient } from '../api/postsClient';
//
// export function PostsPage() {
//   const [posts, setPosts] = useState([]);
//   const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//
//   useEffect(() => { fetchPosts(1); }, []);
//
//   async function fetchPosts(page) {
//     setLoading(true);
//     setError('');
//     try {
//       const res = await postsClient.getAll({ page, limit: 6 });
//       setPosts(res.data.data);
//       setMeta(res.data.meta);
//     } catch (e) { setError(e.message); }
//     finally { setLoading(false); }
//   }
//
//   async function handleDelete(id) {
//     if (!confirm('Yakin hapus?')) return;
//     try {
//       await postsClient.delete(id);
//       setPosts(posts.filter(p => p.id !== id));
//     } catch (e) { alert(e.message); }
//   }
//
//   return (
//     <div style={{ maxWidth: 800, margin: '0 auto', padding: '1rem' }}>
//       <h1>Blog Posts ({meta.total})</h1>
//       {error && <div style={{ color: 'red', padding: '0.5rem', background: '#fee', borderRadius: 4 }}>{error}</div>}
//       {loading ? <div>Loading...</div> : posts.map(post => (
//         <div key={post.id} style={{ border: '1px solid #ddd', padding: '1rem', marginBottom: '0.75rem', borderRadius: 6 }}>
//           <h2>{post.title}</h2>
//           <p>{post.content.substring(0, 80)}...</p>
//           <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
//             <span>By {post.author}</span>
//             <span style={{ background: post.status === 'published' ? '#d4edda' : '#fff3cd', padding: '2px 8px', borderRadius: 4, fontSize: '0.8rem' }}>{post.status}</span>
//             <span>{post.likes} likes</span>
//             <button onClick={() => handleDelete(post.id)} style={{ marginLeft: 'auto', color: '#dc3545', border: 'none', background: 'none', cursor: 'pointer' }}>Hapus</button>
//           </div>
//         </div>
//       ))}
//       <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
//         {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(p => (
//           <button key={p} onClick={() => fetchPosts(p)} style={{ padding: '0.25rem 0.75rem', border: '1px solid #ccc', borderRadius: 4 }}>{p}</button>
//         ))}
//       </div>
//     </div>
//   );
// }
// ============================================================

// TODO(human): src/pages/CreatePostPage.jsx — form create post
// ============================================================
// SOLUSI:
// import { useState } from 'react';
// import { useNavigate } from 'react-router';
// import { postsClient } from '../api/postsClient';
//
// export function CreatePostPage() {
//   const [form, setForm] = useState({ title: '', content: '', author: '' });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();
//
//   function validate() {
//     const e = {};
//     if (!form.title || form.title.length < 5) e.title = 'Title minimal 5 karakter';
//     if (!form.content || form.content.length < 20) e.content = 'Content minimal 20 karakter';
//     if (!form.author) e.author = 'Author wajib diisi';
//     setErrors(e);
//     return Object.keys(e).length === 0;
//   }
//
//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (!validate()) return;
//     setLoading(true);
//     try {
//       await postsClient.create(form);
//       navigate('/posts');
//     } catch (err) { alert(err.message); }
//     finally { setLoading(false); }
//   }
//
//   return (
//     <div style={{ maxWidth: 600, margin: '1rem auto', padding: '1rem' }}>
//       <h2>Buat Post Baru</h2>
//       <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
//         <div>
//           <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Judul (min 5 karakter)" style={{ width: '100%', padding: '0.5rem' }} />
//           {errors.title && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.title}</span>}
//         </div>
//         <div>
//           <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Konten (min 20 karakter)" rows={5} style={{ width: '100%', padding: '0.5rem' }} />
//           {errors.content && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.content}</span>}
//         </div>
//         <div>
//           <input type="text" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} placeholder="Nama Author" style={{ width: '100%', padding: '0.5rem' }} />
//           {errors.author && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.author}</span>}
//         </div>
//         <button type="submit" disabled={loading} style={{ padding: '0.75rem', background: '#007bff', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
//           {loading ? 'Membuat...' : 'Buat Post'}
//         </button>
//       </form>
//     </div>
//   );
// }
// ============================================================
````

---

## `code/05-bonus-pagination-filter.mjs`

````js
// ============================================================
// SOAL 03 — Pagination& Filtering
// ============================================================
// Install: npm install express cors
// Jalankan backend: node code/05-bonus-pagination-filter.mjs
// Install frontend: npm create vite@latest client -- --template react
// Jalankan frontend: cd client && npm install && npm run dev
// ============================================================

// ============================================================
// BACKEND: Node.js + Express — Pagination & Filter
// ============================================================
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

const PORT = process.env.PORT || 3001;

// In-memory data: 50 articles
const articles = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  title: `Artikel ${i + 1}: ${['React Patterns', 'Express Middleware', 'Database Design', 'API Security', 'State Management'][i % 5]}`,
  content: `Konten lengkap untuk artikel ke-${i + 1}. Ini adalah artikel yang membahas topik penting dalam pengembangan web modern.`,
  author: `Author ${(i % 4) + 1}`,
  authorId: (i % 4) + 1,
  category: ['tech', 'life', 'business', 'science'][i % 4],
  status: i % 6 === 0 ? 'draft' : 'published',
  views: Math.floor(Math.random() * 5000),
  likes: Math.floor(Math.random() * 200),
  createdAt: new Date(Date.now() - i * 3600000).toISOString(),
  tags: [['react', 'js'], ['node', 'express'], ['db', 'sql'], ['api', 'rest'], ['state', 'redux']][i % 5],
}));

// ============================================================
// PAGINATION HELPER
// ============================================================

// TODO(human): getPagination(page, limit, totalItems)
// Return: { page, limit, totalItems, totalPages, hasNextPage, hasPrevPage }
// ============================================================
// SOLUSI:
function getPagination(page, limit, totalItems) {
  const totalPages = Math.ceil(totalItems / limit);
  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}
// ============================================================

// ============================================================
// GET /api/articles — Paginated + Filtered list
// ============================================================

// TODO(human): Implement pagination & filtering
// Query params:
//   - page (default 1)
//   - limit (default 10, max 100)
//   - status ('published' | 'draft')
//   - category (exact match)
//   - authorId (exact match)
//   - q (search in title, case-insensitive)
//   - sortBy ('createdAt' | 'views' | 'likes', default: 'createdAt')
//   - order ('asc' | 'desc', default: 'desc')
// Return: { data: [...], meta: { pagination: {...}, filters: {...} } }
// ============================================================
// SOLUSI:
// app.get('/api/articles', (req, res) => {
//   let results = [...articles];
//
//   // Filters
//   if (req.query.status) results = results.filter(a => a.status === req.query.status);
//   if (req.query.category) results = results.filter(a => a.category === req.query.category);
//   if (req.query.authorId) results = results.filter(a => a.authorId === parseInt(req.query.authorId));
//   if (req.query.q) {
//     const q = req.query.q.toLowerCase();
//     results = results.filter(a => a.title.toLowerCase().includes(q));
//   }
//
//   // Sort
//   const sortBy = req.query.sortBy || 'createdAt';
//   const order = req.query.order || 'desc';
//   results.sort((a, b) => {
//     if (order === 'asc') return a[sortBy] > b[sortBy] ? 1 : -1;
//     return a[sortBy] < b[sortBy] ? 1 : -1;
//   });
//
//   // Pagination
//   const page = parseInt(req.query.page) || 1;
//   const limit = Math.min(parseInt(req.query.limit) || 10, 100);
//   const totalItems = results.length;
//   const pagination = getPagination(page, limit, totalItems);
//   const start = (page - 1) * limit;
//   const data = results.slice(start, start + limit);
//
//   res.json({ data, meta: { pagination, filters: { status: req.query.status, category: req.query.category, authorId: req.query.authorId, q: req.query.q, sortBy, order } } });
// });
// ============================================================

// TODO(human): GET /api/articles/:id — single article
// Return 404 if not found
// Include related articles by same author
// ============================================================
// SOLUSI:
// app.get('/api/articles/:id', (req, res) => {
//   const article = articles.find(a => a.id === parseInt(req.params.id));
//   if (!article) return res.status(404).json({ error: 'Artikel tidak ditemukan' });
//   const related = articles.filter(a => a.authorId === article.authorId && a.id !== article.id).slice(0, 3);
//   res.json({ data: { ...article, related } });
// });
// ============================================================

// TODO(human): GET /api/articles/stats — aggregate statistics
// Return: { total, published, draft, byCategory: {...}, byAuthor: {...} }
// ============================================================
// SOLUSI:
// app.get('/api/articles/stats', (req, res) => {
//   const byCategory = {};
//   const byAuthor = {};
//   articles.forEach(a => {
//     byCategory[a.category] = (byCategory[a.category] || 0) + 1;
//     byAuthor[a.author] = (byAuthor[a.author] || 0) + 1;
//   });
//   res.json({
//     total: articles.length,
//     published: articles.filter(a => a.status === 'published').length,
//     draft: articles.filter(a => a.status === 'draft').length,
//     byCategory,
//     byAuthor,
//   });
// });
// ============================================================

app.get('/api/health', (req, res) => res.json({ status: 'ok', total: articles.length }));

app.listen(PORT, () => {
  console.log(`Pagination server running at http://localhost:${PORT}`);
  console.log('Try: GET /api/articles?page=1&limit=10&status=published&category=tech&q=react&sortBy=views&order=desc');
});


// ============================================================
// FRONTEND: React — Pagination & Filter UI
// ============================================================

// TODO(human): src/api/articlesClient.js
// ============================================================
// SOLUSI:
// import axios from 'axios';
// export const articlesAPI = axios.create({ baseURL: 'http://localhost:3001/api', timeout: 5000 });
// ============================================================

// TODO(human): src/pages/ArticlesPage.jsx — article list dengan filter
// Features: search bar, status filter, category filter, pagination
// ============================================================
// SOLUSI:
// import { useState, useEffect } from 'react';
// import { articlesAPI } from '../api/articlesClient';
//
// export function ArticlesPage() {
//   const [articles, setArticles] = useState([]);
//   const [pagination, setPagination] = useState({});
//   const [filters, setFilters] = useState({ status: '', category: '', q: '' });
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(true);
//
//   useEffect(() => { fetchArticles(); }, [page, filters]);
//
//   async function fetchArticles() {
//     setLoading(true);
//     try {
//       const params = { page, limit: 10 };
//       if (filters.status) params.status = filters.status;
//       if (filters.category) params.category = filters.category;
//       if (filters.q) params.q = filters.q;
//       const res = await articlesAPI.get('/articles', { params });
//       setArticles(res.data.data);
//       setPagination(res.data.meta.pagination);
//     } catch (e) { console.error(e); }
//     finally { setLoading(false); }
//   }
//
//   return (
//     <div style={{ maxWidth: 900, margin: '0 auto', padding: '1rem' }}>
//       <h1>Articles</h1>
//       {/* Filter Bar */}
//       <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
//         <input type="text" placeholder="Cari judul..." value={filters.q} onChange={e => setFilters({ ...filters, q: e.target.value })} style={{ padding: '0.5rem', flex: 1 }} />
//         <select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })} style={{ padding: '0.5rem' }}>
//           <option value="">Semua Status</option>
//           <option value="published">Published</option>
//           <option value="draft">Draft</option>
//         </select>
//         <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })} style={{ padding: '0.5rem' }}>
//           <option value="">Semua Kategori</option>
//           <option value="tech">Tech</option>
//           <option value="life">Life</option>
//           <option value="business">Business</option>
//           <option value="science">Science</option>
//         </select>
// <button onClick={() => { setPage(1); fetchArticles(); }} style={{ padding: '0.5rem 1rem', background: '#007bff', color: '#fff', border: 'none', borderRadius: 4 }}>Filter</button>
//       </div>
//
//       {loading ? <div>Loading...</div> : (
//         <>
//           <div style={{ display: 'grid', gap: '0.75rem' }}>
//             {articles.map(a => (
//               <div key={a.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: 6 }}>
//                 <h2>{a.title}</h2>
//                 <p style={{ color: '#666', fontSize: '0.9rem' }}>{a.content.substring(0, 80)}...</p>
//                 <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem', color: '#888' }}>
//                   <span>{a.author}</span>
//                   <span>•</span>
//                   <span>{a.category}</span>
//                   <span>•</span>
//                   <span>{a.views} views</span>
//                   <span>•</span>
//                   <span style={{ background: a.status === 'published' ? '#d4edda' : '#fff3cd', padding: '2px 6px', borderRadius: 3 }}>{a.status}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//
//           {/* Pagination Controls */}
//           <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem', alignItems: 'center' }}>
//             <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={!pagination.hasPrevPage} style={{ padding: '0.5rem 1rem' }}>Prev</button>
//             <span>Halaman {pagination.page} dari {pagination.totalPages} ({pagination.totalItems} artikel)</span>
//             <button onClick={() => setPage(p => p + 1)} disabled={!pagination.hasNextPage} style={{ padding: '0.5rem 1rem' }}>Next</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
// ============================================================

// TODO(human): src/pages/ArticleDetail.jsx — single article with related
// ============================================================
// SOLUSI:
// import { useState, useEffect } from 'react';
// import { useParams } from 'react-router';
// import { articlesAPI } from '../api/articlesClient';
//
// export function ArticleDetail() {
//   const { id } = useParams();
//   const [article, setArticle] = useState(null);
//   const [loading, setLoading] = useState(true);
//
//   useEffect(() => {
//     articlesAPI.get(`/articles/${id}`).then(res => setArticle(res.data.data)).catch(() => setArticle(null)).finally(() => setLoading(false));
//   }, [id]);
//
//   if (loading) return <div>Loading...</div>;
//   if (!article) return <div>Artikel tidak ditemukan</div>;
//
//   return (
//     <div style={{ maxWidth: 800, margin: '1rem auto', padding: '1rem' }}>
//       <h1>{article.title}</h1>
//       <div style={{ color: '#666', marginBottom: '1rem' }}>
//         <span>By {article.author}</span> • <span>{article.category}</span> • <span>{article.views} views</span>
//       </div>
//       <p style={{ lineHeight: 1.7 }}>{article.content}</p>
//       {article.related?.length > 0 && (
//         <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f8f8', borderRadius: 8 }}>
//           <h3>Artikel Terkait</h3>
//           {article.related.map(r => <div key={r.id} style={{ marginTop: '0.5rem' }}>• {r.title}</div>)}
//         </div>
//       )}
//     </div>
//   );
// }
// ============================================================
````

---

## 03-fetch-axios — Common Pitfalls (Perhatikan!)

````javascript
// ❌ SALAH: fetch tidak secara otomatis JSON-encode body
fetch('/api/posts', {
  body: { title: 'Hello' }  // Ini akan gagal!
});

// ✅ BENAR: stringify body
fetch('/api/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Hello' })
});

// ❌ SALAH: tidak handle error response
const data = await fetch('/api/posts');
console.log(data); // tetap readable meskipun status 500

// ✅ BENAR: check ok property
const res = await fetch('/api/posts');
if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
const data = await res.json();
````
