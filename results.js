const benchmarks = [
  [
    {
      "group": "Reference",
      "cells": [
        "Human",
        "–",
        "94.0",
        "92.6",
        "94.8",
        "92.7",
        "91.1",
        "94.0",
        "93.2",
        "92.6",
        "93.0",
        "91.4",
        "92.3",
        "92.77"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "Qwen2.5-VL-7B",
        "1 fps",
        "67.8",
        "55.1",
        "67.2",
        "42.1",
        "66.3",
        "60.9",
        "59.9",
        "51.5",
        "58.8",
        "23.7",
        "44.7",
        "52.28"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "LLaVA-OneVision-7B",
        "32",
        "66.4",
        "57.8",
        "73.3",
        "53.4",
        "71.3",
        "62.0",
        "64.0",
        "54.2",
        "55.4",
        "21.5",
        "43.7",
        "53.85"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "LLaVA-Video-7B",
        "64",
        "69.1",
        "58.7",
        "68.8",
        "49.4",
        "74.3",
        "59.8",
        "63.5",
        "56.2",
        "57.4",
        "7.5",
        "40.4",
        "51.95"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "Qwen2-VL-7B",
        "64",
        "69.1",
        "53.2",
        "63.8",
        "50.6",
        "66.3",
        "60.9",
        "60.7",
        "44.4",
        "66.9",
        "34.4",
        "48.6",
        "54.62"
      ],
      "ranks": {}
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "TimeChat-Online-7B",
        "1 fps",
        "75.2",
        "46.8",
        "70.7",
        "47.8",
        "69.3",
        "61.4",
        "61.9",
        "55.9",
        "59.5",
        "9.7",
        "41.7",
        "51.80"
      ],
      "ranks": {}
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "StreamForest-7B",
        "1 fps",
        "68.5",
        "53.2",
        "71.6",
        "47.8",
        "65.4",
        "60.9",
        "61.2",
        "58.9",
        "64.9",
        "32.3",
        "52.0",
        "56.60"
      ],
      "ranks": {}
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "Streamo-7B",
        "1 fps",
        "79.2",
        "57.8",
        "75.0",
        "49.4",
        "64.4",
        "70.1",
        "66.0",
        "54.6",
        "52.0",
        "31.7",
        "46.1",
        "56.05"
      ],
      "ranks": {}
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "VST-7B",
        "2 fps",
        "80.5",
        "55.1",
        "72.4",
        "55.1",
        "76.2",
        "64.1",
        "67.2",
        "56.9",
        "64.9",
        "48.4",
        "56.7",
        "61.95"
      ],
      "ranks": {}
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "StreamAgent-7B",
        "1 fps",
        "71.20",
        "53.20",
        "63.60",
        "53.90",
        "67.30",
        "58.70",
        "61.30",
        "54.80",
        "58.10",
        "25.80",
        "41.70",
        "51.50"
      ],
      "ranks": {}
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "EventMemAgent-8B",
        "≤32",
        "75.84",
        "69.72",
        "73.28",
        "55.62",
        "67.33",
        "67.93",
        "68.29",
        "59.60",
        "70.95",
        "43.55",
        "58.03",
        "63.16"
      ],
      "ranks": {
        "9": "underline",
        "10": "best"
      }
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "OASIS-8B",
        "–",
        "91.95",
        "80.73",
        "81.03",
        "67.42",
        "67.33",
        "79.89",
        "78.14",
        "61.95",
        "60.14",
        "47.31",
        "57.21",
        "67.68"
      ],
      "ranks": {
        "9": "best"
      }
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "R3-Streaming-7B",
        "1 fps",
        "87.92",
        "70.64",
        "73.28",
        "59.55",
        "69.32",
        "70.65",
        "71.89",
        "51.18",
        "65.54",
        "37.10",
        "51.27",
        "61.58"
      ],
      "ranks": {}
    },
    {
      "group": "SimpleStream",
      "cells": [
        "Qwen3-VL-4B + 4f",
        "4",
        "91.28",
        "78.90",
        "84.48",
        "69.10",
        "75.25",
        "84.24",
        "80.54",
        "53.87",
        "56.76",
        "51.08",
        "53.90",
        "67.22"
      ],
      "ranks": {
        "4": "best"
      }
    },
    {
      "group": "SimpleStream",
      "cells": [
        "Qwen3-VL-8B + 4f",
        "4",
        "93.29",
        "84.40",
        "81.90",
        "64.61",
        "78.22",
        "83.70",
        "81.02",
        "51.85",
        "58.11",
        "52.15",
        "54.04",
        "67.53"
      ],
      "ranks": {
        "2": "underline",
        "3": "underline",
        "6": "best"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-4B (w/o OPSD)",
        "1 fps",
        "92.62",
        "82.57",
        "81.90",
        "70.79",
        "74.26",
        "86.96",
        "81.51",
        "57.91",
        "59.46",
        "56.45",
        "57.94",
        "69.73"
      ],
      "ranks": {
        "7": "best"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-4B",
        "1 fps",
        "93.29",
        "81.65",
        "82.76",
        "71.91",
        "77.23",
        "85.87",
        "82.12",
        "58.59",
        "62.16",
        "68.82",
        "63.19",
        "72.65"
      ],
      "ranks": {
        "2": "underline",
        "4": "underline",
        "5": "underline",
        "6": "underline",
        "7": "underline",
        "11": "underline",
        "12": "underline",
        "13": "underline"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-8B (w/o OPSD)",
        "1 fps",
        "93.96",
        "82.57",
        "82.76",
        "75.84",
        "77.23",
        "84.24",
        "82.77",
        "55.22",
        "64.19",
        "62.90",
        "60.77",
        "71.77"
      ],
      "ranks": {
        "2": "best",
        "4": "underline",
        "5": "best",
        "6": "underline",
        "8": "best"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-8B",
        "1 fps",
        "93.96",
        "85.32",
        "81.90",
        "75.84",
        "76.24",
        "82.07",
        "82.55",
        "57.91",
        "68.92",
        "72.58",
        "66.47",
        "74.51"
      ],
      "ranks": {
        "2": "best",
        "3": "best",
        "5": "best",
        "8": "underline",
        "10": "underline",
        "11": "best",
        "12": "best",
        "13": "best"
      }
    }
  ],
  [
    {
      "group": "Reference",
      "cells": [
        "Human",
        "–",
        "89.47",
        "92.00",
        "93.60",
        "91.47",
        "95.65",
        "92.52",
        "88.00",
        "88.75",
        "89.74",
        "91.30",
        "91.46"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "Qwen2.5-VL-7B",
        "–",
        "78.30",
        "80.50",
        "78.90",
        "80.50",
        "76.70",
        "78.50",
        "79.60",
        "63.40",
        "66.20",
        "53.20",
        "73.70"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "LLaVA-OneVision-7B",
        "32",
        "80.38",
        "74.22",
        "76.03",
        "80.72",
        "72.67",
        "71.65",
        "67.59",
        "65.45",
        "65.72",
        "45.08",
        "71.12"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "Qwen3-VL-8B",
        "0.2–1 fps",
        "73.57",
        "71.09",
        "76.34",
        "80.39",
        "65.22",
        "74.77",
        "78.70",
        "67.89",
        "61.47",
        "47.67",
        "70.20"
      ],
      "ranks": {}
    },
    {
      "group": "Offline Video LLMs",
      "cells": [
        "Qwen2-VL-7B",
        "0.2–1 fps",
        "75.20",
        "77.45",
        "73.19",
        "82.81",
        "68.32",
        "71.03",
        "72.22",
        "61.19",
        "61.47",
        "46.11",
        "69.04"
      ],
      "ranks": {}
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "Dispider-7B",
        "1 fps",
        "74.92",
        "75.53",
        "74.10",
        "73.08",
        "74.44",
        "59.92",
        "76.14",
        "62.91",
        "62.16",
        "45.80",
        "67.63"
      ],
      "ranks": {}
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "TimeChat-Online-7B",
        "1 fps",
        "80.22",
        "82.03",
        "79.50",
        "83.33",
        "76.10",
        "78.50",
        "78.70",
        "64.63",
        "69.60",
        "57.98",
        "75.36"
      ],
      "ranks": {
        "3": "underline",
        "11": "best"
      }
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "StreamForest-7B",
        "1 fps",
        "83.11",
        "82.81",
        "82.65",
        "84.26",
        "77.50",
        "78.19",
        "76.85",
        "69.11",
        "75.64",
        "54.40",
        "77.26"
      ],
      "ranks": {
        "3": "best"
      }
    },
    {
      "group": "Online / Streaming Video LLMs",
      "cells": [
        "VST-7B",
        "2 fps",
        "85.40",
        "82.00",
        "86.40",
        "89.10",
        "74.20",
        "87.20",
        "82.40",
        "73.10",
        "73.90",
        "47.30",
        "79.50"
      ],
      "ranks": {}
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "StreamAgent-7B",
        "1 fps",
        "79.63",
        "78.31",
        "79.28",
        "75.87",
        "74.74",
        "76.92",
        "82.94",
        "66.31",
        "73.69",
        "55.40",
        "74.28"
      ],
      "ranks": {
        "11": "underline"
      }
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "EventMemAgent-8B",
        "≤32",
        "83.92",
        "76.56",
        "87.70",
        "85.29",
        "77.02",
        "79.44",
        "77.78",
        "68.29",
        "72.24",
        "48.70",
        "77.00"
      ],
      "ranks": {}
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "OASIS-8B",
        "–",
        "–",
        "–",
        "–",
        "–",
        "–",
        "–",
        "–",
        "–",
        "–",
        "–",
        "78.22"
      ],
      "ranks": {}
    },
    {
      "group": "Online Video Agents",
      "cells": [
        "R3-Streaming-7B/4B",
        "1 fps",
        "82.38",
        "77.34",
        "84.23",
        "82.37",
        "80.50",
        "82.87",
        "84.26",
        "69.92",
        "69.03",
        "43.62",
        "76.36"
      ],
      "ranks": {
        "6": "best"
      }
    },
    {
      "group": "SimpleStream",
      "cells": [
        "Qwen3-VL-4B + 4f",
        "4",
        "84.74",
        "68.75",
        "92.11",
        "90.16",
        "78.12",
        "88.16",
        "76.85",
        "74.39",
        "80.17",
        "43.52",
        "80.34"
      ],
      "ranks": {}
    },
    {
      "group": "SimpleStream",
      "cells": [
        "Qwen3-VL-8B + 4f",
        "4",
        "84.20",
        "74.22",
        "92.11",
        "88.20",
        "76.88",
        "89.72",
        "83.33",
        "76.02",
        "78.19",
        "41.97",
        "80.46"
      ],
      "ranks": {}
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-4B (w/o OPSD)",
        "1 fps",
        "87.47",
        "67.19",
        "92.43",
        "90.49",
        "79.38",
        "89.10",
        "87.96",
        "79.67",
        "81.87",
        "43.01",
        "82.15"
      ],
      "ranks": {
        "4": "underline",
        "5": "underline",
        "10": "underline"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-4B",
        "1 fps",
        "87.74",
        "71.09",
        "92.11",
        "91.80",
        "79.38",
        "90.03",
        "87.96",
        "80.89",
        "82.15",
        "40.93",
        "82.67"
      ],
      "ranks": {
        "5": "best",
        "9": "underline",
        "10": "best",
        "12": "underline"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-8B (w/o OPSD)",
        "1 fps",
        "88.01",
        "66.41",
        "92.43",
        "89.84",
        "76.88",
        "91.28",
        "90.74",
        "80.89",
        "79.60",
        "41.45",
        "82.03"
      ],
      "ranks": {
        "2": "underline",
        "4": "underline",
        "7": "underline",
        "8": "best",
        "9": "underline"
      }
    },
    {
      "group": "StreamDuo",
      "cells": [
        "StreamDuo-8B",
        "1 fps",
        "89.10",
        "68.75",
        "93.06",
        "91.80",
        "80.00",
        "92.21",
        "88.89",
        "82.11",
        "81.87",
        "41.45",
        "83.31"
      ],
      "ranks": {
        "2": "best",
        "4": "best",
        "5": "best",
        "6": "underline",
        "7": "best",
        "8": "underline",
        "9": "best",
        "10": "underline",
        "12": "best"
      }
    }
  ],
  [
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "Recent frames",
        "67.75",
        "69.70",
        "+1.95"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "+ Visual memory",
        "67.26",
        "71.11",
        "+3.85"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "+ Caption memory",
        "69.73",
        "72.65",
        "+2.92"
      ],
      "ranks": {
        "1": "best",
        "2": "best"
      }
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "Recent frames",
        "67.12",
        "67.92",
        "+0.80"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "+ Visual memory",
        "64.49",
        "66.71",
        "+2.22"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "+ Caption memory",
        "71.77",
        "74.51",
        "+2.74"
      ],
      "ranks": {
        "1": "best",
        "2": "best"
      }
    }
  ],
  [
    {
      "group": "Reference",
      "cells": [
        "VST-7B",
        "8,854",
        "2.29",
        "2.30"
      ],
      "ranks": {}
    },
    {
      "group": "Reference",
      "cells": [
        "Dispider-7B",
        "4,458",
        "9.01",
        "9.07"
      ],
      "ranks": {}
    },
    {
      "group": "Reference",
      "cells": [
        "TimeChat-Online-7B",
        "5,078",
        "4.83",
        "4.87"
      ],
      "ranks": {}
    },
    {
      "group": "Reference",
      "cells": [
        "StreamForest-7B",
        "9,036",
        "1.42",
        "1.61"
      ],
      "ranks": {}
    },
    {
      "group": "Reference",
      "cells": [
        "SimpleStream-8B + 4f",
        "1,864",
        "0.64",
        "0.65"
      ],
      "ranks": {}
    },
    {
      "group": "Reference",
      "cells": [
        "SimpleStream-8B + 20f",
        "9,096",
        "2.71",
        "2.83"
      ],
      "ranks": {}
    },
    {
      "group": "Reference",
      "cells": [
        "StreamDuo-8B",
        "1,974",
        "0.65",
        "0.68"
      ],
      "ranks": {}
    }
  ],
  [
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "H only",
        "70.17",
        "77.66"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "R only",
        "69.73",
        "82.15"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "Joint",
        "71.37",
        "81.95"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-4B",
      "cells": [
        "Duo Supervision",
        "72.65",
        "82.67"
      ],
      "ranks": {
        "1": "best",
        "2": "best"
      }
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "H only",
        "72.82",
        "79.34"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "R only",
        "71.60",
        "81.39"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "Joint",
        "72.26",
        "81.71"
      ],
      "ranks": {}
    },
    {
      "group": "Qwen3-VL-8B",
      "cells": [
        "Duo Supervision",
        "74.51",
        "83.31"
      ],
      "ranks": {
        "1": "best",
        "2": "best"
      }
    }
  ],
  [
    {
      "group": "Reference",
      "cells": [
        "Qwen2.5-VL-3B",
        "61.94",
        "64.09",
        "+2.15"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen2.5-VL-7B",
        "66.91",
        "71.70",
        "+4.79"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen2.5-VL-32B",
        "70.59",
        "73.14",
        "+2.55"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen3-VL-2B",
        "64.83",
        "67.14",
        "+2.31"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen3-VL-4B",
        "69.73",
        "72.65",
        "+2.92"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen3-VL-8B",
        "71.77",
        "74.51",
        "+2.74"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen3-VL-32B",
        "74.87",
        "77.02",
        "+2.15"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen3.5-4B",
        "68.68",
        "68.87",
        "+0.19"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "Qwen3.5-9B",
        "71.16",
        "73.43",
        "+2.27"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "InternVL2.5-8B",
        "66.79",
        "68.10",
        "+1.31"
      ],
      "ranks": {
        "2": "best"
      }
    },
    {
      "group": "Reference",
      "cells": [
        "InternVL3.5-8B",
        "61.53",
        "65.92",
        "+4.39"
      ],
      "ranks": {
        "2": "best"
      }
    }
  ]
];
