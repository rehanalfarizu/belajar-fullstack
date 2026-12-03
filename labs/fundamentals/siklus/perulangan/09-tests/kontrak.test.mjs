import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk hitung rak terisi",
      [
        [
          2,
          0,
          1
        ]
      ],
      2
    ],
    [
      "kasus 2 untuk hitung rak terisi",
      [
        []
      ],
      0
    ],
    [
      "kasus 3 untuk hitung rak terisi",
      [
        [
          0,
          0
        ]
      ],
      0
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk jumlah nilai yang melewati ambang",
      [
        [
          2,
          4,
          5
        ],
        4
      ],
      9
    ],
    [
      "kasus 2 untuk jumlah nilai yang melewati ambang",
      [
        [
          2,
          2
        ],
        2
      ],
      4
    ],
    [
      "kasus 3 untuk jumlah nilai yang melewati ambang",
      [
        [],
        1
      ],
      0
    ],
    [
      "kasus 4 untuk jumlah nilai yang melewati ambang",
      [
        [
          0,
          1
        ],
        2
      ],
      0
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk jumlah semua nilai",
      [
        [
          2,
          4
        ]
      ],
      6
    ],
    [
      "kasus 2 untuk jumlah semua nilai",
      [
        []
      ],
      0
    ],
    [
      "kasus 3 untuk jumlah semua nilai",
      [
        [
          7
        ]
      ],
      7
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk cari posisi pertama",
      [
        [
          1,
          4,
          5
        ],
        4
      ],
      1
    ],
    [
      "kasus 2 untuk cari posisi pertama",
      [
        [
          4,
          0
        ],
        4
      ],
      0
    ],
    [
      "kasus 3 untuk cari posisi pertama",
      [
        [
          1,
          2
        ],
        4
      ],
      -1
    ],
    [
      "kasus 4 untuk cari posisi pertama",
      [
        [],
        4
      ],
      -1
    ]
  ]
});
