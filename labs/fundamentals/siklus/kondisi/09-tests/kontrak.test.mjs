import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk status antrean",
      [
        0
      ],
      "kosong"
    ],
    [
      "kasus 2 untuk status antrean",
      [
        4
      ],
      "pendek"
    ],
    [
      "kasus 3 untuk status antrean",
      [
        5
      ],
      "panjang"
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk status jadwal",
      [
        479
      ],
      "tutup"
    ],
    [
      "kasus 2 untuk status jadwal",
      [
        480
      ],
      "buka"
    ],
    [
      "kasus 3 untuk status jadwal",
      [
        959
      ],
      "buka"
    ],
    [
      "kasus 4 untuk status jadwal",
      [
        960
      ],
      "tutup"
    ],
    [
      "kasus 5 untuk status jadwal",
      [
        "480"
      ],
      "tidak-valid"
    ],
    [
      "kasus 6 untuk status jadwal",
      [
        1440
      ],
      "tidak-valid"
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk batas waktu",
      [
        959
      ],
      "terima"
    ],
    [
      "kasus 2 untuk batas waktu",
      [
        960
      ],
      "tolak"
    ],
    [
      "kasus 3 untuk batas waktu",
      [
        961
      ],
      "tolak"
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk keputusan layanan",
      [
        480,
        true
      ],
      "terima"
    ],
    [
      "kasus 2 untuk keputusan layanan",
      [
        480,
        false
      ],
      "perlu-reservasi"
    ],
    [
      "kasus 3 untuk keputusan layanan",
      [
        960,
        true
      ],
      "tutup"
    ],
    [
      "kasus 4 untuk keputusan layanan",
      [
        480,
        "true"
      ],
      "tidak-valid"
    ],
    [
      "kasus 5 untuk keputusan layanan",
      [
        -1,
        false
      ],
      "tidak-valid"
    ]
  ]
});
