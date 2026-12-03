import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk label sesi",
      [],
      "Sesi umum"
    ],
    [
      "kasus 2 untuk label sesi",
      [
        "Nisa"
      ],
      "Sesi: Nisa"
    ],
    [
      "kasus 3 untuk label sesi",
      [
        "ruang dua"
      ],
      "Sesi: ruang dua"
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk sapaan terminal",
      [
        " Nisa "
      ],
      "Halo, Nisa."
    ],
    [
      "kasus 2 untuk sapaan terminal",
      [],
      "Halo, Pelajar."
    ],
    [
      "kasus 3 untuk sapaan terminal",
      [
        "   "
      ],
      "Halo, Pelajar."
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk label program",
      [
        "Nisa"
      ],
      "Peserta: Nisa"
    ],
    [
      "kasus 2 untuk label program",
      [],
      "Peserta: Anonim"
    ],
    [
      "kasus 3 untuk label program",
      [
        "Ruang Dua"
      ],
      "Peserta: Ruang Dua"
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk mode ringkas",
      [
        "--ringkas"
      ],
      "Ringkas"
    ],
    [
      "kasus 2 untuk mode ringkas",
      [
        "--lengkap"
      ],
      "Lengkap"
    ],
    [
      "kasus 3 untuk mode ringkas",
      [],
      "Mode tidak dikenal"
    ],
    [
      "kasus 4 untuk mode ringkas",
      [
        "--acak"
      ],
      "Mode tidak dikenal"
    ]
  ]
});
