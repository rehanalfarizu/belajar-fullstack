import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk cek jumlah di bawah batas",
      [
        2,
        3
      ],
      true
    ],
    [
      "kasus 2 untuk cek jumlah di bawah batas",
      [
        3,
        3
      ],
      false
    ],
    [
      "kasus 3 untuk cek jumlah di bawah batas",
      [
        4,
        3
      ],
      false
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk judul yang perlu dipesan ulang",
      [
        [
          {
            "title": "A",
            "stock": 0
          },
          {
            "title": "B",
            "stock": 2
          },
          {
            "title": "C",
            "stock": 1
          }
        ],
        2
      ],
      [
        "A",
        "C"
      ]
    ],
    [
      "kasus 2 untuk judul yang perlu dipesan ulang",
      [
        [],
        3
      ],
      []
    ],
    [
      "kasus 3 untuk judul yang perlu dipesan ulang",
      [
        [
          {
            "title": "A",
            "stock": 0
          }
        ],
        0
      ],
      []
    ],
    [
      "kasus 4 untuk judul yang perlu dipesan ulang",
      [
        [
          {
            "title": "C",
            "stock": 1
          },
          {
            "title": "A",
            "stock": 0
          }
        ],
        2
      ],
      [
        "C",
        "A"
      ]
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk hitung entri di bawah batas",
      [
        [
          1,
          3,
          4
        ],
        3
      ],
      1
    ],
    [
      "kasus 2 untuk hitung entri di bawah batas",
      [
        [
          3
        ],
        3
      ],
      0
    ],
    [
      "kasus 3 untuk hitung entri di bawah batas",
      [
        [],
        3
      ],
      0
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk pindahkan aturan ke daftar pesanan",
      [
        [
          {
            "id": "A",
            "units": 0
          },
          {
            "id": "B",
            "units": 2
          },
          {
            "id": "C",
            "units": 3
          }
        ],
        2
      ],
      {
        "accepted": [
          "B"
        ],
        "total": 2
      }
    ],
    [
      "kasus 2 untuk pindahkan aturan ke daftar pesanan",
      [
        [],
        5
      ],
      {
        "accepted": [],
        "total": 0
      }
    ],
    [
      "kasus 3 untuk pindahkan aturan ke daftar pesanan",
      [
        [
          {
            "id": "B",
            "units": 2
          },
          {
            "id": "A",
            "units": 1
          }
        ],
        2
      ],
      {
        "accepted": [
          "B",
          "A"
        ],
        "total": 3
      }
    ]
  ]
});
