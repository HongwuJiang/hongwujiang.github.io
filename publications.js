// Sources: Hongwu Jiang’s CV, DBLP (CC0) and publisher records.
// Set selected to true to feature a paper, and use one or more topics per paper.
const papers = [
  {
    "title": "R-RAC: A 55-nm Sampling-Based Motion Control Accelerator Featuring 5.4-kHz Update Rate and RRAM-Based Random Number Generation",
    "authors": "Shaoxuan Li, Liangcheng Zhao, Tianchu Dong, Ruihao He, Zikun Wei, Tianze Wu, Shanshi Huang, Liang Zhao, Hongwu Jiang",
    "year": 2026,
    "venue": "ESSERC",
    "booktitle": "2026 IEEE European Solid-State Electronics Research Conference (ESSERC)",
    "type": "conference",
    "doi": "10.1109/ESSERC71398.2026.11781901",
    "pages": "453--456",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "selected": true,
    "id": "r-rac"
  },
  {
    "title": "TOKCIM: A 65nm All-Digital Compute-in-Memory Transformer Accelerator with Advanced Weight Sparsity Handling and SoftMax Acceleration",
    "authors": "Shaoxuan Li, Zikun Wei, Ruihao He, Cong Wang, Ye Gu, Tianchu Dong, Yucheng Cai, Hongwu Jiang",
    "year": 2026,
    "venue": "CICC",
    "type": "conference",
    "doi": "10.1109/CICC65509.2026.11509500",
    "pages": "1--4",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "selected": true,
    "id": "tokcim"
  },
  {
    "title": "Voxel-PIM: An Efficient Process-in-Memory Based ASIC Accelerator for Voxel-Based Point Cloud Neural Networks",
    "authors": "Xipeng Lin, Shaoxuan Li, Shanshi Huang, Hongwu Jiang",
    "year": 2026,
    "venue": "IEEE TC",
    "type": "journal",
    "doi": "10.1109/TC.2026.3663077",
    "volume": "75",
    "number": "5",
    "pages": "1796--1808",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "selected": true,
    "id": "voxel-pim"
  },
  {
    "title": "PS-CAM: An Efficient Content-addressable Memory based Accelerator for Point Search in Point Clouds",
    "authors": "Xipeng Lin, Shaoxuan Li, Shanshi Huang, Hongwu Jiang",
    "year": 2026,
    "venue": "DAC",
    "type": "conference",
    "link": "https://63dac.conference-program.com/presentation/?id=RESEARCH406&sess=sess313",
    "articleno": "99",
    "numpages": "7",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "selected": true,
    "id": "ps-cam",
    "program": true
  },
  {
    "title": "Quantifying Scalability-Performance Trade-offs: A Design Space Exploration of Compute-in-Memory based Ising Machines",
    "authors": "Ruihao He, Cong Wang, Liangcheng Zhao, Xipeng Lin, Shaoxuan Li, Hongwu Jiang",
    "year": 2026,
    "venue": "ACM TODAES",
    "type": "journal",
    "doi": "10.1145/3816256",
    "topics": [
      "memory",
      "codesign"
    ],
    "selected": true,
    "id": "ising-scalability"
  },
  {
    "title": "Electronic-Photonic Hybrid CIM-based Ising Machine with Interaction-Aware Update Strategy for Combinatorial Optimization Problems",
    "authors": "Ruihao He, Cong Wang, Liangcheng Zhao, Zefeng Xu, Hongwu Jiang",
    "year": 2026,
    "venue": "ISCAS",
    "type": "conference",
    "doi": "10.1109/ISCAS66217.2026.11562044",
    "pages": "474--478",
    "topics": [
      "memory",
      "codesign"
    ],
    "id": "ising"
  },
  {
    "title": "CIM-SIFT: An Efficient Compute-in-Memory Accelerator for Real-time SIFT Algorithm",
    "authors": "Zhengxi Yan, Cong Wang, Xipeng Lin, Jing Zhang, Hongwu Jiang",
    "year": 2026,
    "venue": "ISCAS",
    "type": "conference",
    "doi": "10.1109/ISCAS66217.2026.11562615",
    "pages": "967--971",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "id": "cim-sift"
  },
  {
    "title": "An Efficient Compute-in-Memory based Accelerator for Point-based Point Cloud Neural Networks",
    "authors": "Xipeng Lin, Cong Wang, Shanshi Huang, Hongwu Jiang",
    "year": 2025,
    "venue": "DAC",
    "type": "conference",
    "doi": "10.1109/DAC63849.2025.11132775",
    "pages": "1--7",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ]
  },
  {
    "title": "OpenC²: An Open-Source End-to-End Hardware Compiler Development Framework for Digital Compute-in-Memory Macro",
    "authors": "Tianchu Dong, Shaoxuan Li, Yihang Zuo, Hongwu Jiang, Yuzhe Ma, Shanshi Huang",
    "year": 2025,
    "venue": "DATE",
    "type": "conference",
    "doi": "10.23919/DATE64628.2025.10993122",
    "pages": "1--2",
    "topics": [
      "memory",
      "codesign"
    ],
    "code": "https://github.com/OpenC2-official/OpenC2_V1.0",
    "pdf": "https://personal.hkust-gz.edu.cn/yuzhema/papers/C43-DATE2025-OpenC2.pdf"
  },
  {
    "title": "RCIM: A Reconfigurable Compute-in-Memory Architecture for Artificial, Spiking and Hybrid Neural Networks",
    "authors": "Ruihao He, Cong Wang, Xipeng Lin, Shaoxuan Li, Hongwu Jiang",
    "year": 2025,
    "venue": "ICTA",
    "type": "conference",
    "link": "https://epapers2.org/icta2025/ESR/session_view.php?session_id=9",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "program": true
  },
  {
    "title": "Voxel-CIM: An Efficient Compute-in-Memory Accelerator for Voxel-based Point Cloud Neural Networks",
    "authors": "Xipeng Lin, Shanshi Huang, Hongwu Jiang",
    "year": 2024,
    "venue": "ICCAD",
    "type": "conference",
    "doi": "10.1145/3676536.3676714",
    "articleno": "214",
    "numpages": "9",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "pdf": "https://arxiv.org/pdf/2409.19077"
  },
  {
    "title": "ENNA: An Efficient Neural Network Accelerator Design Based on ADC-Free Compute-In-Memory Subarrays",
    "authors": "Hongwu Jiang, Shanshi Huang, Wantong Li, Shimeng Yu",
    "year": 2023,
    "venue": "IEEE TCAS-I",
    "type": "journal",
    "doi": "10.1109/TCSI.2022.3208755",
    "volume": "70",
    "number": "1",
    "pages": "353--363",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "Hardware-aware Quantization/Mapping Strategies for Compute-in-Memory Accelerators",
    "authors": "Shanshi Huang, Hongwu Jiang, Shimeng Yu",
    "year": 2023,
    "venue": "ACM TODAES",
    "type": "journal",
    "doi": "10.1145/3569940",
    "volume": "28",
    "number": "3",
    "articleno": "34",
    "numpages": "23",
    "topics": [
      "codesign"
    ],
    "selected": true,
    "id": "quant",
    "award": "2024 ACM TODAES Best Paper Award"
  },
  {
    "title": "Compute-in-Memory Architecture",
    "authors": "Hongwu Jiang, Shanshi Huang, Shimeng Yu",
    "year": 2023,
    "venue": "Handbook of Computer Architecture",
    "type": "chapter",
    "doi": "10.1007/978-981-15-6401-7_62-1",
    "pages": "1--40",
    "topics": [
      "memory"
    ]
  },
  {
    "title": "Analog-to-Digital Converter Design Exploration for Compute-in-Memory Accelerators",
    "authors": "Hongwu Jiang, Wantong Li, Shanshi Huang, Stefan Cosemans, Francky Catthoor, Shimeng Yu",
    "year": 2022,
    "venue": "IEEE Design & Test",
    "type": "journal",
    "doi": "10.1109/MDAT.2021.3050715",
    "volume": "39",
    "number": "2",
    "pages": "48--55",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "MAC-ECC: In-Situ Error Correction and Its Design Methodology for Reliable NVM-Based Compute-in-Memory Inference Engine",
    "authors": "Wantong Li, James Read, Hongwu Jiang, Shimeng Yu",
    "year": 2022,
    "venue": "IEEE JETCAS",
    "type": "journal",
    "doi": "10.1109/JETCAS.2022.3223031",
    "volume": "12",
    "number": "4",
    "pages": "835--845",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "Two-Way Transpose Multibit 6T SRAM Computing-in-Memory Macro for Inference-Training AI Edge Chips",
    "authors": "Jian-Wei Su, Xin Si, Yen-Chi Chou, Ting-Wei Chang, Wei-Hsing Huang, Yung-Ning Tu, Ruhui Liu, Pei-Jung Lu, Ta-Wei Liu, Jing-Hong Wang, Yen-Lin Chung, Jin-Sheng Ren, Fu-Chun Chang, Yuan Wu, Hongwu Jiang, Shanshi Huang, Sih-Han Li, Shyh-Shyuan Sheu, Chih-I Wu, Chung-Chuan Lo, Ren-Shuo Liu, Chih-Cheng Hsieh, Kea-Tiong Tang, Shimeng Yu, Meng-Fan Chang",
    "year": 2022,
    "venue": "IEEE JSSC",
    "type": "journal",
    "doi": "10.1109/JSSC.2021.3108344",
    "volume": "57",
    "number": "2",
    "pages": "609--624",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "A 40-nm MLC-RRAM Compute-in-Memory Macro With Sparsity Control, On-Chip Write-Verify, and Temperature-Independent ADC References",
    "authors": "Wantong Li, Xiaoyu Sun, Shanshi Huang, Hongwu Jiang, Shimeng Yu",
    "year": 2022,
    "venue": "IEEE JSSC",
    "type": "journal",
    "doi": "10.1109/JSSC.2022.3163197",
    "volume": "57",
    "number": "9",
    "pages": "2868--2877",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "Achieving High In Situ Training Accuracy and Energy Efficiency with Analog Non-Volatile Synaptic Devices",
    "authors": "Shanshi Huang, Xiaoyu Sun, Xiaochen Peng, Hongwu Jiang, Shimeng Yu",
    "year": 2022,
    "venue": "ACM TODAES",
    "type": "journal",
    "doi": "10.1145/3500929",
    "volume": "27",
    "number": "4",
    "articleno": "37",
    "numpages": "19",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "A 40nm RRAM Compute-in-Memory Macro with Parallelism-Preserving ECC for Iso-Accuracy Voltage Scaling",
    "authors": "Wantong Li, James Read, Hongwu Jiang, Shimeng Yu",
    "year": 2022,
    "venue": "ESSCIRC",
    "type": "conference",
    "doi": "10.1109/esscirc55480.2022.9911464",
    "pages": "101--104",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "A 40nm Analog-Input ADC-Free Compute-in-Memory RRAM Macro with Pulse-Width Modulation between Sub-arrays",
    "authors": "Hongwu Jiang, Wantong Li, Shanshi Huang, Shimeng Yu",
    "year": 2022,
    "venue": "VLSI",
    "type": "conference",
    "doi": "10.1109/VLSITECHNOLOGYANDCIR46769.2022.9830211",
    "pages": "266--267",
    "topics": [
      "memory",
      "asic"
    ],
    "selected": true,
    "id": "rram40",
    "award": "VLSI Symposium Highlight Paper"
  },
  {
    "title": "NeuroSim Simulator for Compute-in-Memory Hardware Accelerator: Validation and Benchmark",
    "authors": "Anni Lu, Xiaochen Peng, Wantong Li, Hongwu Jiang, Shimeng Yu",
    "year": 2021,
    "venue": "Frontiers in AI",
    "type": "journal",
    "doi": "10.3389/FRAI.2021.659060",
    "volume": "4",
    "articleno": "659060",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "DNN+NeuroSim V2.0: An End-to-End Benchmarking Framework for Compute-in-Memory Accelerators for On-Chip Training",
    "authors": "Xiaochen Peng, Shanshi Huang, Hongwu Jiang, Anni Lu, Shimeng Yu",
    "year": 2021,
    "venue": "IEEE TCAD",
    "type": "journal",
    "doi": "10.1109/TCAD.2020.3043731",
    "volume": "40",
    "number": "11",
    "pages": "2306--2319",
    "topics": [
      "memory",
      "codesign"
    ],
    "selected": true,
    "id": "neurosim",
    "award": "2023 IEEE TCAD Donald O. Pederson Best Paper Award",
    "pdf": "https://arxiv.org/pdf/2003.06471"
  },
  {
    "title": "Secure XOR-CIM Engine: Compute-In-Memory SRAM Architecture With Embedded XOR Encryption",
    "authors": "Shanshi Huang, Hongwu Jiang, Xiaochen Peng, Wantong Li, Shimeng Yu",
    "year": 2021,
    "venue": "IEEE TVLSI",
    "type": "journal",
    "doi": "10.1109/tvlsi.2021.3120296",
    "volume": "29",
    "number": "12",
    "pages": "2027--2039",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "NeuroSim Validation with 40nm RRAM Compute-in-Memory Macro",
    "authors": "Anni Lu, Xiaochen Peng, Wantong Li, Hongwu Jiang, Shimeng Yu",
    "year": 2021,
    "venue": "AICAS",
    "type": "conference",
    "doi": "10.1109/AICAS51828.2021.9458501",
    "pages": "1--4",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "Secure-RRAM: A 40nm 16kb Compute-in-Memory Macro with Reconfigurability, Sparsity Control, and Embedded Security",
    "authors": "Wantong Li, Shanshi Huang, Xiaoyu Sun, Hongwu Jiang, Shimeng Yu",
    "year": 2021,
    "venue": "CICC",
    "type": "conference",
    "doi": "10.1109/CICC51472.2021.9431558",
    "pages": "1--2",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "A 40nm RRAM Compute-in-Memory Macro Featuring On-Chip Write-Verify and Offset-Cancelling ADC References",
    "authors": "Wantong Li, Xiaoyu Sun, Hongwu Jiang, Shanshi Huang, Shimeng Yu",
    "year": 2021,
    "venue": "ESSCIRC",
    "type": "conference",
    "doi": "10.1109/esscirc53450.2021.9567844",
    "pages": "79--82",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "Exploiting Process Variations to Protect Machine Learning Inference Engine from Chip Cloning",
    "authors": "Shanshi Huang, Xiaochen Peng, Hongwu Jiang, Yandong Luo, Shimeng Yu",
    "year": 2021,
    "venue": "ISCAS",
    "type": "conference",
    "link": "https://dblp.org/rec/conf/iscas/HuangPJLY21",
    "pages": "1--5",
    "topics": [
      "codesign"
    ]
  },
  {
    "title": "Mitigating Adversarial Attack for Compute-in-Memory Accelerator Utilizing On-chip Finetune",
    "authors": "Shanshi Huang, Hongwu Jiang, Shimeng Yu",
    "year": 2021,
    "venue": "NVMSA",
    "type": "conference",
    "doi": "10.1109/NVMSA53655.2021.9628739",
    "pages": "1--6",
    "topics": [
      "codesign"
    ],
    "pdf": "https://arxiv.org/pdf/2104.06377"
  },
  {
    "title": "Compute-in-Memory Chips for Deep Learning: Recent Trends and Prospects",
    "authors": "Shimeng Yu, Hongwu Jiang, Shanshi Huang, Xiaochen Peng, Anni Lu",
    "year": 2021,
    "venue": "IEEE CAS Magazine",
    "type": "journal",
    "doi": "10.1109/MCAS.2021.3092533",
    "volume": "21",
    "number": "3",
    "pages": "31--56",
    "topics": [
      "memory"
    ]
  },
  {
    "title": "CIMAT: A Compute-In-Memory Architecture for On-chip Training Based on Transpose SRAM Arrays",
    "authors": "Hongwu Jiang, Xiaochen Peng, Shanshi Huang, Shimeng Yu",
    "year": 2020,
    "venue": "IEEE TC",
    "type": "journal",
    "doi": "10.1109/TC.2020.2980533",
    "volume": "69",
    "number": "7",
    "pages": "944--954",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "A Two-way SRAM Array based Accelerator for Deep Neural Network On-chip Training",
    "authors": "Hongwu Jiang, Shanshi Huang, Xiaochen Peng, Jian-Wei Su, Yen-Chi Chou, Wei-Hsing Huang, Ta-Wei Liu, Ruhui Liu, Meng-Fan Chang, Shimeng Yu",
    "year": 2020,
    "venue": "DAC",
    "type": "conference",
    "doi": "10.1109/DAC18072.2020.9218524",
    "pages": "1--6",
    "topics": [
      "memory",
      "asic",
      "codesign"
    ],
    "id": "two-way",
    "award": "DAC Best Paper Nomination"
  },
  {
    "title": "Overcoming Challenges for Achieving High in-situ Training Accuracy with Emerging Memories",
    "authors": "Shanshi Huang, Xiaoyu Sun, Xiaochen Peng, Hongwu Jiang, Shimeng Yu",
    "year": 2020,
    "venue": "DATE",
    "type": "conference",
    "doi": "10.23919/DATE48585.2020.9116215",
    "pages": "1025--1030",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "XOR-CIM: Compute-In-Memory SRAM Architecture with Embedded XOR Encryption",
    "authors": "Shanshi Huang, Hongwu Jiang, Xiaochen Peng, Wantong Li, Shimeng Yu",
    "year": 2020,
    "venue": "ICCAD",
    "type": "conference",
    "doi": "10.1145/3400302.3415678",
    "articleno": "77",
    "numpages": "6",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "MINT: Mixed-Precision RRAM-Based IN-Memory Training Architecture",
    "authors": "Hongwu Jiang, Shanshi Huang, Xiaochen Peng, Shimeng Yu",
    "year": 2020,
    "venue": "ISCAS",
    "type": "conference",
    "doi": "10.1109/ISCAS45731.2020.9181020",
    "pages": "1--5",
    "topics": [
      "memory",
      "codesign"
    ]
  },
  {
    "title": "A 28nm 64Kb Inference-Training Two-Way Transpose Multibit 6T SRAM Compute-in-Memory Macro for AI Edge Chips",
    "authors": "Jian-Wei Su, Xin Si, Yen-Chi Chou, Ting-Wei Chang, Wei-Hsing Huang, Yung-Ning Tu, Ruhui Liu, Pei-Jung Lu, Ta-Wei Liu, Jing-Hong Wang, Zhixiao Zhang, Hongwu Jiang, Shanshi Huang, Chung-Chuan Lo, Ren-Shuo Liu, Chih-Cheng Hsieh, Kea-Tiong Tang, Shyh-Shyuan Sheu, Sih-Han Li, Heng-Yuan Lee, Shih-Chieh Chang, Shimeng Yu, Meng-Fan Chang",
    "year": 2020,
    "venue": "ISSCC",
    "type": "conference",
    "doi": "10.1109/ISSCC19947.2020.9062949",
    "pages": "240--242",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "Architectural Design of 3D NAND Flash based Compute-in-Memory for Inference Engine",
    "authors": "Wonbo Shim, Hongwu Jiang, Xiaochen Peng, Shimeng Yu",
    "year": 2020,
    "venue": "MEMSYS",
    "type": "conference",
    "doi": "10.1145/3422575.3422779",
    "pages": "77--85",
    "topics": [
      "memory"
    ]
  },
  {
    "title": "8T XNOR-SRAM based Parallel Compute-in-Memory for Deep Neural Network Accelerator",
    "authors": "Hongwu Jiang, Rui Liu, Shimeng Yu",
    "year": 2020,
    "venue": "MWSCAS",
    "type": "conference",
    "doi": "10.1109/MWSCAS48704.2020.9184455",
    "pages": "257--260",
    "topics": [
      "memory",
      "asic"
    ]
  },
  {
    "title": "CIMAT: a transpose SRAM-based compute-in-memory architecture for deep neural network on-chip training",
    "authors": "Hongwu Jiang, Xiaochen Peng, Shanshi Huang, Shimeng Yu",
    "year": 2019,
    "venue": "MEMSYS",
    "type": "conference",
    "doi": "10.1145/3357526.3357552",
    "pages": "490--496",
    "topics": [
      "memory"
    ]
  }
];
