import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk hitung total dengan tambahan",
      [
        5
      ],
      5
    ],
    [
      "kasus 2 untuk hitung total dengan tambahan",
      [
        5,
        2
      ],
      7
    ],
    [
      "kasus 3 untuk hitung total dengan tambahan",
      [
        5,
        0
      ],
      5
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk modularisasi paket",
      [
        11,
        4
      ],
      {
        "full": 2,
        "remainder": 3
      }
    ],
    [
      "kasus 2 untuk modularisasi paket",
      [
        8,
        4
      ],
      {
        "full": 2,
        "remainder": 0
      }
    ],
    [
      "kasus 3 untuk modularisasi paket",
      [
        0,
        4
      ],
      {
        "full": 0,
        "remainder": 0
      }
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk hasil kapasitas",
      [
        8,
        3
      ],
      5
    ],
    [
      "kasus 2 untuk hasil kapasitas",
      [
        8,
        8
      ],
      0
    ],
    [
      "kasus 3 untuk hasil kapasitas",
      [
        0,
        0
      ],
      0
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk label ringkasan terpisah",
      [
        12,
        3
      ],
      "Tersedia: 9"
    ],
    [
      "kasus 2 untuk label ringkasan terpisah",
      [
        5,
        8
      ],
      "Tersedia: 0"
    ],
    [
      "kasus 3 untuk label ringkasan terpisah",
      [
        0,
        0
      ],
      "Tersedia: 0"
    ]
  ]
});
