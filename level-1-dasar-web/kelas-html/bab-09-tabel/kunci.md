# Kunci Bab 9. Tabel

[Kembali ke materi](materi.md)

## Level 1 dan Level 2

Level 2 sudah mencakup Level 1:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nilai Semester 6</title>
  <style>
    table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
  </style>
</head>
<body>
  <table>
    <caption>Nilai Semester 6</caption>
    <colgroup>
      <col style="background-color: #e0f2fe;">
      <col span="2">
    </colgroup>
    <thead>
      <tr>
        <th scope="col">Mata Kuliah</th>
        <th scope="col">SKS</th>
        <th scope="col">Nilai</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Pemrograman Web</th>
        <td>3</td>
        <td>A</td>
      </tr>
      <tr>
        <th scope="row">Basis Data</th>
        <td>3</td>
        <td>A-</td>
      </tr>
      <tr>
        <th scope="row">Jaringan Komputer</th>
        <td>3</td>
        <td>B+</td>
      </tr>
      <tr>
        <th scope="row">Statistika</th>
        <td>2</td>
        <td>B</td>
      </tr>
      <tr>
        <th scope="row">Bahasa Inggris</th>
        <td>2</td>
        <td>A</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Total SKS</th>
        <td>13</td>
        <td></td>
      </tr>
    </tfoot>
  </table>
</body>
</html>
```

## Level 3

Tabel punya 4 kolom (Jam, Senin, Selasa, Rabu). Hitung sel yang **ditulis** di setiap baris:

| Baris | Sel yang ditulis | Alasan |
|---|---|---|
| Judul | 4 | Jam, Senin, Selasa, Rabu |
| 07.00 | 4 | Jam, Pemrograman Web (`rowspan="2"`), Basis Data, Praktikum (`rowspan="3"`) |
| 08.50 | 2 | Jam, Statistika. Senin terpakai rowspan dari atas, Rabu juga. |
| 10.40 | 2 | Jam, Seminar (`colspan="2"` untuk Senin dan Selasa). Rabu masih terpakai rowspan. |
| 12.20 | 2 | Jam, ISTIRAHAT (`colspan="3"`) |

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jadwal Kuliah</title>
  <style>
    table, th, td { border: 1px solid #64748b; border-collapse: collapse; padding: 4px 8px; }
  </style>
</head>
<body>
  <table>
    <caption>Jadwal Kuliah</caption>
    <thead>
      <tr>
        <th scope="col">Jam</th>
        <th scope="col">Senin</th>
        <th scope="col">Selasa</th>
        <th scope="col">Rabu</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">07.00–08.40</th>
        <td rowspan="2">Pemrograman Web (2 jam)</td>
        <td>Basis Data</td>
        <td rowspan="3">Praktikum Jaringan (3 jam)</td>
      </tr>
      <tr>
        <th scope="row">08.50–10.30</th>
        <td>Statistika</td>
      </tr>
      <tr>
        <th scope="row">10.40–12.20</th>
        <td colspan="2">Seminar (gabungan)</td>
      </tr>
      <tr>
        <th scope="row">12.20–13.00</th>
        <td colspan="3">ISTIRAHAT</td>
      </tr>
    </tbody>
  </table>
</body>
</html>
```

Kalau tampilanmu berantakan, hampir pasti ada baris yang selnya kelebihan: biasanya lupa bahwa kolom
Rabu masih terpakai rowspan di baris 08.50 dan 10.40.
