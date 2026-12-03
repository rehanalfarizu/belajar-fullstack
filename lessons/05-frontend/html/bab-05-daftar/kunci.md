# Kunci Bab 5. Daftar

[Kembali ke materi](materi.md)

## Level 1

```html
<h2>Aplikasi yang sering saya pakai</h2>
<ul>
  <li>WhatsApp</li>
  <li>VS Code</li>
  <li>Chrome</li>
  <li>Spotify</li>
  <li>Google Maps</li>
</ul>

<h2>Membuat mi instan</h2>
<ol>
  <li>Didihkan 400 ml air.</li>
  <li>Masukkan mi, masak 3 menit.</li>
  <li>Tuang bumbu ke mangkuk.</li>
  <li>Tiriskan mi, campur dengan bumbu.</li>
</ol>
```

Aplikasi: urutan tidak penting (`ul`). Mi instan: urutan langkah penting (`ol`).

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Soal HTML</title>
</head>
<body>
  <h1>Soal HTML</h1>
  <ol>
    <li>Tag untuk paragraf adalah ...
      <ol type="A">
        <li>&lt;para&gt;</li>
        <li>&lt;p&gt;</li>
        <li>&lt;pg&gt;</li>
        <li>&lt;text&gt;</li>
      </ol>
    </li>
    <li>Atribut wajib pada img adalah ...
      <ol type="A">
        <li>src dan alt</li>
        <li>width dan height</li>
        <li>title</li>
        <li>href</li>
      </ol>
    </li>
    <li>Daftar bernomor dibuat dengan ...
      <ol type="A">
        <li>ul</li>
        <li>dl</li>
        <li>ol</li>
        <li>li</li>
      </ol>
    </li>
  </ol>

  <h2>Soal lanjutan</h2>
  <ol start="4">
    <li>Apa beda ul dan ol?</li>
    <li>Kapan memakai dl?</li>
  </ol>
</body>
</html>
```

Perhatikan: `&lt;p&gt;` di pilihan jawaban, supaya tag tampil sebagai teks (bab 4).

## Level 3

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kurikulum</title>
</head>
<body>
  <h1>Kurikulum Saya</h1>
  <ol>
    <li>Semester 1
      <ul>
        <li>Algoritma Pemrograman
          <ul>
            <li>Percabangan</li>
            <li>Perulangan</li>
          </ul>
        </li>
        <li>Matematika Diskrit
          <ul>
            <li>Logika</li>
            <li>Himpunan</li>
          </ul>
        </li>
      </ul>
    </li>
    <li>Semester 2
      <ul>
        <li>Pemrograman Web
          <ul>
            <li>HTML</li>
            <li>CSS</li>
          </ul>
        </li>
        <li>Basis Data
          <ul>
            <li>ERD</li>
            <li>SQL</li>
          </ul>
        </li>
      </ul>
    </li>
  </ol>

  <h2>Glosarium</h2>
  <dl>
    <dt>Void element</dt>
    <dd>Elemen tanpa isi dan tanpa tag penutup, misalnya img dan br.</dd>
    <dt>Atribut</dt>
    <dd>Informasi tambahan di tag pembuka, berbentuk nama="nilai".</dd>
    <dt>Atribut boolean</dt>
    <dd>Atribut yang cukup ditulis namanya, misalnya reversed.</dd>
    <dt>Entity</dt>
    <dd>Kode untuk karakter khusus, diawali &amp; dan diakhiri titik koma.</dd>
    <dt>Block</dt>
    <dd>Elemen yang selalu mulai di baris baru, misalnya p dan h1.</dd>
  </dl>

  <h2>Lagu Favorit</h2>
  <ol reversed>
    <li>Lagu peringkat tiga</li>
    <li>Lagu peringkat dua</li>
    <li>Lagu peringkat satu</li>
  </ol>
</body>
</html>
```

Perhatikan `&amp;` di glosarium: menulis tanda `&` sebagai teks.
