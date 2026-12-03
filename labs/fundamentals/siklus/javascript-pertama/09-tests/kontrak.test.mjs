import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk baris status",
      [
        "Nisa"
      ],
      "Siap: Nisa"
    ],
    [
      "kasus 2 untuk baris status",
      [
        ""
      ],
      "Tanpa nama"
    ],
    [
      "kasus 3 untuk baris status",
      [
        "Rak B"
      ],
      "Siap: Rak B"
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk label dua nilai",
      [
        "A",
        4
      ],
      "A-4"
    ],
    [
      "kasus 2 untuk label dua nilai",
      [
        "B",
        0
      ],
      "B-0"
    ],
    [
      "kasus 3 untuk label dua nilai",
      [
        "Rak utama",
        12
      ],
      "Rak utama-12"
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk huruf kapital",
      [
        "Nisa"
      ],
      "NISA"
    ],
    [
      "kasus 2 untuk huruf kapital",
      [
        ""
      ],
      ""
    ],
    [
      "kasus 3 untuk huruf kapital",
      [
        "rak 2"
      ],
      "RAK 2"
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk baris inventaris",
      [
        "A",
        4
      ],
      "Rak A, nomor 4"
    ],
    [
      "kasus 2 untuk baris inventaris",
      [
        "",
        0
      ],
      "Rak Tidak diketahui, nomor 0"
    ],
    [
      "kasus 3 untuk baris inventaris",
      [
        "B",
        21
      ],
      "Rak B, nomor 21"
    ]
  ]
});
