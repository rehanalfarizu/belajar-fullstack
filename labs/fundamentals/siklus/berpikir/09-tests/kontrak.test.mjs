import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk sisa tempat duduk",
      [
        12,
        9
      ],
      3
    ],
    [
      "kasus 2 untuk sisa tempat duduk",
      [
        12,
        12
      ],
      0
    ],
    [
      "kasus 3 untuk sisa tempat duduk",
      [
        12,
        13
      ],
      0
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk kemasan utuh dan sisa",
      [
        9,
        4
      ],
      {
        "full": 2,
        "remaining": 1
      }
    ],
    [
      "kasus 2 untuk kemasan utuh dan sisa",
      [
        8,
        4
      ],
      {
        "full": 2,
        "remaining": 0
      }
    ],
    [
      "kasus 3 untuk kemasan utuh dan sisa",
      [
        0,
        4
      ],
      {
        "full": 0,
        "remaining": 0
      }
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk jumlah baki yang diperlukan",
      [
        9,
        4
      ],
      3
    ],
    [
      "kasus 2 untuk jumlah baki yang diperlukan",
      [
        8,
        4
      ],
      2
    ],
    [
      "kasus 3 untuk jumlah baki yang diperlukan",
      [
        0,
        4
      ],
      0
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk pesanan dengan suplai cadangan",
      [
        9,
        10,
        3
      ],
      2
    ],
    [
      "kasus 2 untuk pesanan dengan suplai cadangan",
      [
        4,
        10,
        3
      ],
      0
    ],
    [
      "kasus 3 untuk pesanan dengan suplai cadangan",
      [
        4,
        2,
        3
      ],
      4
    ],
    [
      "kasus 4 untuk pesanan dengan suplai cadangan",
      [
        0,
        2,
        3
      ],
      0
    ]
  ]
});
