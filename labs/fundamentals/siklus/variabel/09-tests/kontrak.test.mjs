import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk hitung unit dari teks",
      [
        "12"
      ],
      12
    ],
    [
      "kasus 2 untuk hitung unit dari teks",
      [
        "000"
      ],
      0
    ],
    [
      "kasus 3 untuk hitung unit dari teks",
      [
        ""
      ],
      null
    ],
    [
      "kasus 4 untuk hitung unit dari teks",
      [
        "1e3"
      ],
      null
    ],
    [
      "kasus 5 untuk hitung unit dari teks",
      [
        12
      ],
      null
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk jumlahkan stok dua rak",
      [
        "12",
        "3"
      ],
      15
    ],
    [
      "kasus 2 untuk jumlahkan stok dua rak",
      [
        "0",
        "0"
      ],
      0
    ],
    [
      "kasus 3 untuk jumlahkan stok dua rak",
      [
        "",
        "1"
      ],
      null
    ],
    [
      "kasus 4 untuk jumlahkan stok dua rak",
      [
        " 4",
        "3"
      ],
      null
    ],
    [
      "kasus 5 untuk jumlahkan stok dua rak",
      [
        "9007199254740991",
        "1"
      ],
      null
    ],
    [
      "kasus 6 untuk jumlahkan stok dua rak",
      [
        "2",
        3
      ],
      null
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk gabung dua jumlah",
      [
        "12",
        "3"
      ],
      15
    ],
    [
      "kasus 2 untuk gabung dua jumlah",
      [
        "0",
        "2"
      ],
      2
    ],
    [
      "kasus 3 untuk gabung dua jumlah",
      [
        "9",
        "10"
      ],
      19
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk ambil jumlah dalam rentang",
      [
        "04",
        4
      ],
      4
    ],
    [
      "kasus 2 untuk ambil jumlah dalam rentang",
      [
        "5",
        4
      ],
      null
    ],
    [
      "kasus 3 untuk ambil jumlah dalam rentang",
      [
        "0",
        0
      ],
      0
    ],
    [
      "kasus 4 untuk ambil jumlah dalam rentang",
      [
        "",
        2
      ],
      null
    ],
    [
      "kasus 5 untuk ambil jumlah dalam rentang",
      [
        "-1",
        2
      ],
      null
    ]
  ]
});
