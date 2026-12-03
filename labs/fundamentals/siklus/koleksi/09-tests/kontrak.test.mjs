import { exerciseContract } from "../../cek-kontrak.mjs";

exerciseContract({
  "terbimbing": [
    [
      "kasus 1 untuk judul dari katalog",
      [
        [
          {
            "title": "Laut",
            "stock": 0
          },
          {
            "title": "Bumi",
            "stock": 2
          }
        ]
      ],
      [
        "Laut",
        "Bumi"
      ]
    ],
    [
      "kasus 2 untuk judul dari katalog",
      [
        []
      ],
      []
    ],
    [
      "kasus 3 untuk judul dari katalog",
      [
        [
          {
            "title": "Sore",
            "stock": 1
          }
        ]
      ],
      [
        "Sore"
      ]
    ]
  ],
  "mandiri": [
    [
      "kasus 1 untuk saring buku yang bisa dipinjam",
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
        ]
      ],
      [
        "B",
        "C"
      ]
    ],
    [
      "kasus 2 untuk saring buku yang bisa dipinjam",
      [
        []
      ],
      []
    ],
    [
      "kasus 3 untuk saring buku yang bisa dipinjam",
      [
        [
          {
            "title": "A",
            "stock": 0
          }
        ]
      ],
      []
    ]
  ],
  "debugging": [
    [
      "kasus 1 untuk stok berdasarkan judul",
      [
        [
          {
            "title": "A",
            "stock": 0
          }
        ],
        "A"
      ],
      0
    ],
    [
      "kasus 2 untuk stok berdasarkan judul",
      [
        [
          {
            "title": "B",
            "stock": 4
          }
        ],
        "B"
      ],
      4
    ],
    [
      "kasus 3 untuk stok berdasarkan judul",
      [
        [],
        "A"
      ],
      null
    ]
  ],
  "tantangan": [
    [
      "kasus 1 untuk ringkasan stok rendah",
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
      {
        "titles": [
          "A",
          "C"
        ],
        "units": 1
      }
    ],
    [
      "kasus 2 untuk ringkasan stok rendah",
      [
        [],
        2
      ],
      {
        "titles": [],
        "units": 0
      }
    ],
    [
      "kasus 3 untuk ringkasan stok rendah",
      [
        [
          {
            "title": "A",
            "stock": 2
          }
        ],
        2
      ],
      {
        "titles": [],
        "units": 0
      }
    ]
  ]
});
