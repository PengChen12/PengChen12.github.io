// ============================================================================
// Peng Chen — Personal Academic Homepage Data (Colophon Editorial Style)
// Edit this file to update your profile, news, publications, and academic service.
// No build step is required: commit and push directly to GitHub Pages.
// ============================================================================

window.SITE_DATA = {
  meta: {
    title: "Peng Chen — East China Normal University",
    description:
      "Academic homepage of Peng Chen, Ph.D. student at East China Normal University working on deep learning for time series analysis, foundation models, and multimodal reasoning.",
    canonical: "https://pengchen12.github.io/",
    defaultStyle: "margin", // "margin" (editorial paper layout) or "catalog" (library index cards)
    defaultShowFigures: true,
    // Set externalCvPdf to a PDF path (e.g. "./assets/files/curriculum_vitae.pdf")
    // once you upload your real CV PDF; leave null to use the built-in typeset CV view.
    externalCvPdf: null
  },

  profile: {
    name: "Peng Chen",
    initials: "PC",
    position: "Ph.D. Student in Data Science and Engineering",
    affiliation: "East China Normal University",
    affiliationUrl: "https://www.ecnu.edu.cn/",
    department: "School of Data Science and Engineering",
    departmentUrl: "https://dase.ecnu.edu.cn/",
    lab: "Decision Intelligence Lab (DI@DaSE)",
    labUrl: "https://decisionintelligence.github.io/index",
    location: "Shanghai, China",
    email: "pchen@stu.ecnu.edu.cn",
    avatar: "./assets/img/peng1204_avatar.jpg",
    avatarFull: "./assets/img/peng1204.jpg",
    links: {
      email: "mailto:pchen@stu.ecnu.edu.cn",
      scholar: "https://scholar.google.com/citations?user=xWrQThQAAAAJ&hl=en",
      github: "https://github.com/PengChen12"
    },
    showSubtitle: false,
    sidebarEducation: [],
    sidebarInternships: [
      "Alibaba Cloud",
      "Ant International"
    ],
    interests: [],
    cvInterests: [
      "Time Series Analytics",
      "Time Series Foundation Models",
      "Multimodal Learning"
    ],
    bioHtml: [
      `I am a Ph.D. student in the <a href="https://dase.ecnu.edu.cn/" target="_blank" rel="noopener">School of Data Science and Engineering</a> at <a href="https://www.ecnu.edu.cn/" target="_blank" rel="noopener">East China Normal University</a> and a member of the <a href="https://decisionintelligence.github.io/index" target="_blank" rel="noopener">Decision Intelligence Lab (DI@DaSE)</a>, advised by Prof. <a href="https://scholar.google.com/citations?hl=en&user=WMXNm88AAAAJ" target="_blank" rel="noopener">Chenjuan Guo</a>, Assoc. Prof. <a href="https://shuyang96.github.io/" target="_blank" rel="noopener">Yang Shu</a>, and Prof. <a href="https://binyangdk.github.io/" target="_blank" rel="noopener">Bin Yang</a>.`,
      `My research focuses on <strong>deep learning for time series</strong>, aiming to model, understand, and generalize across complex dynamics. Specifically, I study how <strong>time series foundation models</strong> generalize across domains and tasks, and how <strong>multimodal information</strong> supports forecasting and reasoning. My work targets real-world applications such as cloud resource management, financial analytics, and industrial systems. My primary research directions include:`,
      `<ul class="research-pillars">
        <li><strong>Time Series Analytics</strong></li>
        <li><strong>Time Series Foundation Models</strong></li>
        <li><strong>Multimodal Learning</strong></li>
      </ul>`
    ],
    calloutHtml: ""
  },

  education: [
    {
      period: "Present",
      degree: "Ph.D. Student in Data Science and Engineering",
      institution: "East China Normal University (ECNU)",
      institutionUrl: "https://www.ecnu.edu.cn/",
      detail:
        "School of Data Science and Engineering · Decision Intelligence Lab (DI@DaSE) · Advised by Prof. Chenjuan Guo, Assoc. Prof. Yang Shu, and Prof. Bin Yang."
    }
  ],

  newsInitialCount: 6,
  news: [
    {
      date: "Nov 2026",
      isNew: true,
      html: `Our time series analytics foundation model <strong>TimeSeek</strong> has been accepted to <strong>IEEE TPAMI 2026</strong>.`
    },
    {
      date: "Sep 2026",
      isNew: true,
      html: `Our multimodal time series foundation model <strong>HORAI</strong> has been accepted to <strong>NeurIPS 2026</strong>.`
    },
    {
      date: "Sep 2026",
      isNew: true,
      html: `<strong>CC-Time</strong> (cross-model and cross-modality time series forecasting) has been accepted to <strong>ICDE 2027</strong>.`
    },
    {
      date: "May 2026",
      html: `Our causal generation model for time series (<strong>LCF</strong>) has been accepted to <strong>KDD 2026</strong>.`
    },
    {
      date: "May 2026",
      html: `Our time series question answering and reasoning model (<strong>PATRA</strong>) has been accepted to <strong>ICML 2026</strong>.`
    },
    {
      date: "Jan 2026",
      html: `Three papers — <strong>VoT</strong>, <strong>Aurora</strong>, and <strong>MindTS</strong> — have been accepted to <strong>ICLR 2026</strong>.`
    },
    {
      date: "Nov 2025",
      html: `<em>Towards Non-Stationary Time Series Forecasting with Temporal Stabilization and Frequency Differencing</em> (<strong>DTAF</strong>) has been accepted to <strong>AAAI 2026</strong>.`
    },
    {
      date: "Jul 2025",
      html: `<em>Towards Measuring and Modeling Geometric Structures in Time Series Forecasting via Image Modality</em> (<strong>TSGI</strong>) has been accepted to <strong>ACM MM 2025</strong>.`
    },
    {
      date: "May 2025",
      html: `Our comprehensive benchmark on time series forecasting foundation models (<strong>TSFM-Bench</strong>) has been accepted to <strong>KDD 2025</strong>.`
    },
    {
      date: "May 2025",
      html: `Two general time series forecasting models — <strong>ROSE</strong> and <strong>LightGTS</strong> — have been accepted to <strong>ICML 2025</strong>.`
    },
    {
      date: "Apr 2025",
      html: `<strong>AimTS</strong> (augmented series and image contrastive learning for time series classification) has been accepted to <strong>ICDE 2025</strong>.`
    },
    {
      date: "Jan 2025",
      html: `<strong>Air-DualODE</strong> (physics-informed dual neural ODEs in open systems) has been accepted to <strong>ICLR 2025</strong>.`
    },
    {
      date: "Jan 2024",
      html: `Our multi-scale adaptive pathway forecasting model <strong>Pathformer</strong> has been accepted to <strong>ICLR 2024</strong>.`
    }
  ],

  publicationCategories: [
    { id: "all", label: "All" },
    { id: "selected", label: "Selected" },
    { id: "first", label: "First / Co-First" },
    { id: "Foundation Models", label: "Foundation Models" },
    { id: "Multimodal", label: "Multimodal" },
    { id: "Forecasting", label: "Forecasting" },
    { id: "Reasoning & Causality", label: "Reasoning & Causality" },
    { id: "Benchmarks", label: "Benchmarks" }
  ],

  publications: [
    {
      id: "cctime2027",
      title: "CC-Time: Cross-Model and Cross-Modality Time Series Forecasting",
      authors: [
        { name: "Peng Chen", me: true },
        { name: "Yihang Wang" },
        { name: "Yang Shu" },
        { name: "Yunyao Cheng" },
        { name: "Kai Zhao" },
        { name: "Zhongwen Rao" },
        { name: "Lujia Pan" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "ICDE 2027",
      venue: "IEEE International Conference on Data Engineering (ICDE), 2027",
      year: 2027,
      selected: true,
      firstAuthor: true,
      tags: ["Multimodal", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2508.12235v3",
      image: "./assets/img/CCTime.png",
      bibtex: `@inproceedings{chen2027cctime,
  title={CC-Time: Cross-Model and Cross-Modality Time Series Forecasting},
  author={Chen, Peng and Wang, Yihang and Shu, Yang and Cheng, Yunyao and Zhao, Kai and Rao, Zhongwen and Pan, Lujia and Yang, Bin and Guo, Chenjuan},
  booktitle={IEEE International Conference on Data Engineering (ICDE)},
  year={2027}
}`
    },
    {
      id: "timeseek2026",
      title: "TimeSeek: Multi-Task and Multi-Domain Pretraining for Generalized Time Series Analytics",
      authors: [
        { name: "Peng Chen", me: true },
        { name: "Yihang Wang" },
        { name: "Zhongwen Rao" },
        { name: "Yang Shu" },
        { name: "Yuying Qiu" },
        { name: "Yuxuan Chen" },
        { name: "Lujia Pan" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "TPAMI 2026",
      venue: "IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI), 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      highlight: "Journal",
      tags: ["Foundation Models", "Forecasting"],
      image: "./assets/img/TimeSeek.png",
      bibtex: `@article{chen2026timeseek,
  title={TimeSeek: Multi-Task and Multi-Domain Pretraining for Generalized Time Series Analytics},
  author={Chen, Peng and Wang, Yihang and Rao, Zhongwen and Shu, Yang and Qiu, Yuying and Chen, Yuxuan and Pan, Lujia and Yang, Bin and Guo, Chenjuan},
  journal={IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)},
  year={2026}
}`
    },
    {
      id: "horai2026",
      title: "Empowering Time Series Analysis with Large-Scale Multimodal Pretraining",
      authors: [
        { name: "Peng Chen", me: true },
        { name: "Siyuan Wang" },
        { name: "Shiyan Hu" },
        { name: "Xingjian Wu" },
        { name: "Yang Shu" },
        { name: "Zhongwen Rao" },
        { name: "Meng Wang" },
        { name: "Yijie Li" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "NeurIPS 2026",
      venue: "Conference on Neural Information Processing Systems (NeurIPS), 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      tags: ["Foundation Models", "Multimodal"],
      pdf: "https://arxiv.org/pdf/2602.05646",
      image: "./assets/img/Horai.png",
      bibtex: `@inproceedings{chen2026horai,
  title={Empowering Time Series Analysis with Large-Scale Multimodal Pretraining},
  author={Chen, Peng and Wang, Siyuan and Hu, Shiyan and Wu, Xingjian and Shu, Yang and Rao, Zhongwen and Wang, Meng and Li, Yijie and Yang, Bin and Guo, Chenjuan},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2026}
}`
    },
    {
      id: "patra2026",
      title: "PATRA: Pattern-Aware Alignment and Balanced Reasoning for Time Series Question Answering",
      authors: [
        { name: "Junkai Lu", equal: true },
        { name: "Peng Chen", me: true, equal: true },
        { name: "Xingjian Wu", equal: true },
        { name: "Yang Shu" },
        { name: "Chenjuan Guo", corr: true },
        { name: "Christian S. Jensen" },
        { name: "Bin Yang" }
      ],
      venueShort: "ICML 2026",
      venue: "International Conference on Machine Learning (ICML), 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      tags: ["Multimodal", "Reasoning & Causality"],
      pdf: "https://arxiv.org/pdf/2602.23161",
      code: "https://github.com/decisionintelligence/PATRA",
      image: "./assets/img/PATRA.png",
      bibtex: `@inproceedings{lu2026patra,
  title={PATRA: Pattern-Aware Alignment and Balanced Reasoning for Time Series Question Answering},
  author={Lu, Junkai and Chen, Peng and Wu, Xingjian and Shu, Yang and Guo, Chenjuan and Jensen, Christian S. and Yang, Bin},
  booktitle={International Conference on Machine Learning (ICML)},
  year={2026}
}`
    },
    {
      id: "lcf2026",
      title: "Latent Causal Flow: Continuous Backdoor Adjustment for Time Series Generation",
      authors: [
        { name: "Changchen Song", equal: true },
        { name: "Peng Chen", me: true, equal: true },
        { name: "Yang Shu", corr: true }
      ],
      venueShort: "KDD 2026",
      venue: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD), 2026",
      year: 2026,
      selected: true,
      firstAuthor: true,
      tags: ["Reasoning & Causality"],
      pdf: "https://arxiv.org/pdf/2602.23161",
      image: "./assets/img/LCF.png",
      bibtex: `@inproceedings{song2026lcf,
  title={Latent Causal Flow: Continuous Backdoor Adjustment for Time Series Generation},
  author={Song, Changchen and Chen, Peng and Shu, Yang},
  booktitle={ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},
  year={2026}
}`
    },
    {
      id: "musebench2026",
      title: "Beyond Numerical Time Series: A Unified Benchmark for Multimodal Forecasting with Heterogeneous Context",
      authors: [
        { name: "Peng Chen", me: true },
        { name: "Zhihao Zhuang" },
        { name: "Hongzhou Chen" },
        { name: "Junhao Huang" },
        { name: "Aiping Yang" },
        { name: "Mengsen Wu" },
        { name: "Yiding Liu" },
        { name: "Xilin Dai" },
        { name: "Zewei Dong", corr: true }
      ],
      venueShort: "arXiv 2026",
      venue: "arXiv Preprint (arXiv:2609.15087), 2026",
      year: 2026,
      selected: false,
      firstAuthor: true,
      tags: ["Multimodal", "Benchmarks", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2609.15087",
      image: "./assets/img/MUSE-Bench.png",
      bibtex: `@article{chen2026musebench,
  title={Beyond Numerical Time Series: A Unified Benchmark for Multimodal Forecasting with Heterogeneous Context},
  author={Chen, Peng and Zhuang, Zhihao and Chen, Hongzhou and Huang, Junhao and Yang, Aiping and Wu, Mengsen and Liu, Yiding and Dai, Xilin and Dong, Zewei},
  journal={arXiv preprint arXiv:2609.15087},
  year={2026}
}`
    },
    {
      id: "vot2026",
      title: "Unlocking the Value of Text: Event-Driven Reasoning and Multi-Level Alignment for Time Series Forecasting",
      authors: [
        { name: "Siyuan Wang" },
        { name: "Peng Chen", me: true },
        { name: "Yihang Wang" },
        { name: "Wanghui Qiu" },
        { name: "Yang Shu", corr: true },
        { name: "Chenjuan Guo" },
        { name: "Bin Yang" }
      ],
      venueShort: "ICLR 2026",
      venue: "International Conference on Learning Representations (ICLR), 2026",
      year: 2026,
      selected: false,
      firstAuthor: false,
      tags: ["Multimodal", "Reasoning & Causality", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2603.15452",
      code: "https://github.com/decisionintelligence/VoT",
      image: "./assets/img/VoT.png",
      bibtex: `@inproceedings{wang2026vot,
  title={Unlocking the Value of Text: Event-Driven Reasoning and Multi-Level Alignment for Time Series Forecasting},
  author={Wang, Siyuan and Chen, Peng and Wang, Yihang and Qiu, Wanghui and Shu, Yang and Guo, Chenjuan and Yang, Bin},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026}
}`
    },
    {
      id: "aurora2026",
      title: "Aurora: Towards Universal Generative Multimodal Time Series Forecasting",
      authors: [
        { name: "Xingjian Wu" },
        { name: "Jianxin Jin" },
        { name: "Wanghui Qiu" },
        { name: "Peng Chen", me: true },
        { name: "Yang Shu" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "ICLR 2026",
      venue: "International Conference on Learning Representations (ICLR), 2026",
      year: 2026,
      selected: false,
      firstAuthor: false,
      tags: ["Foundation Models", "Multimodal", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2509.22295",
      code: "https://github.com/decisionintelligence/Aurora",
      image: "./assets/img/Aurora.png",
      bibtex: `@inproceedings{wu2026aurora,
  title={Aurora: Towards Universal Generative Multimodal Time Series Forecasting},
  author={Wu, Xingjian and Jin, Jianxin and Qiu, Wanghui and Chen, Peng and Shu, Yang and Yang, Bin and Guo, Chenjuan},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026}
}`
    },
    {
      id: "mindts2026",
      title: "Towards Multimodal Time Series Anomaly Detection with Semantic Alignment and Condensed Interaction",
      authors: [
        { name: "Shiyan Hu" },
        { name: "Jianxin Jin" },
        { name: "Yang Shu" },
        { name: "Peng Chen", me: true },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "ICLR 2026",
      venue: "International Conference on Learning Representations (ICLR), 2026",
      year: 2026,
      selected: false,
      firstAuthor: false,
      tags: ["Multimodal"],
      pdf: "https://arxiv.org/pdf/2603.21612",
      code: "https://github.com/decisionintelligence/MindTS",
      image: "./assets/img/MindTS.png",
      bibtex: `@inproceedings{hu2026mindts,
  title={Towards Multimodal Time Series Anomaly Detection with Semantic Alignment and Condensed Interaction},
  author={Hu, Shiyan and Jin, Jianxin and Shu, Yang and Chen, Peng and Yang, Bin and Guo, Chenjuan},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2026}
}`
    },
    {
      id: "dtaf2026",
      title: "Towards Non-Stationary Time Series Forecasting with Temporal Stabilization and Frequency Differencing",
      authors: [
        { name: "Junkai Lu" },
        { name: "Peng Chen", me: true },
        { name: "Chenjuan Guo" },
        { name: "Yang Shu" },
        { name: "Meng Wang" },
        { name: "Bin Yang", corr: true }
      ],
      venueShort: "AAAI 2026",
      venue: "AAAI Conference on Artificial Intelligence (AAAI), 2026",
      year: 2026,
      selected: false,
      firstAuthor: false,
      tags: ["Forecasting"],
      pdf: "https://arxiv.org/pdf/2511.08229",
      code: "https://github.com/decisionintelligence/DTAF",
      blog: "https://mp.weixin.qq.com/s/UQlxZlSWx8D_3doNk1pqAw",
      image: "./assets/img/DTAF.png",
      bibtex: `@inproceedings{lu2026dtaf,
  title={Towards Non-Stationary Time Series Forecasting with Temporal Stabilization and Frequency Differencing},
  author={Lu, Junkai and Chen, Peng and Guo, Chenjuan and Shu, Yang and Wang, Meng and Yang, Bin},
  booktitle={AAAI Conference on Artificial Intelligence (AAAI)},
  year={2026}
}`
    },
    {
      id: "rose2025",
      title: "Towards a General Time Series Forecasting Model with Unified Representation and Adaptive Transfer",
      authors: [
        { name: "Yihang Wang" },
        { name: "Yuying Qiu" },
        { name: "Peng Chen", me: true },
        { name: "Kai Zhao" },
        { name: "Yang Shu" },
        { name: "Zhongwen Rao", corr: true },
        { name: "Lujia Pan" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "ICML 2025",
      venue: "International Conference on Machine Learning (ICML), 2025",
      year: 2025,
      selected: false,
      firstAuthor: false,
      tags: ["Foundation Models", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2405.17478",
      image: "./assets/img/Rose.png",
      bibtex: `@inproceedings{wang2025rose,
  title={Towards a General Time Series Forecasting Model with Unified Representation and Adaptive Transfer},
  author={Wang, Yihang and Qiu, Yuying and Chen, Peng and Zhao, Kai and Shu, Yang and Rao, Zhongwen and Pan, Lujia and Yang, Bin and Guo, Chenjuan},
  booktitle={International Conference on Machine Learning (ICML)},
  year={2025}
}`
    },
    {
      id: "lightgts2025",
      title: "LightGTS: A Lightweight General Time Series Forecasting Model",
      authors: [
        { name: "Yihang Wang" },
        { name: "Yuying Qiu" },
        { name: "Peng Chen", me: true },
        { name: "Yang Shu" },
        { name: "Zhongwen Rao" },
        { name: "Lujia Pan" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo", corr: true }
      ],
      venueShort: "ICML 2025",
      venue: "International Conference on Machine Learning (ICML), 2025",
      year: 2025,
      selected: false,
      firstAuthor: false,
      tags: ["Foundation Models", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2506.06005",
      code: "https://github.com/decisionintelligence/LightGTS",
      image: "./assets/img/LightGTS.png",
      bibtex: `@inproceedings{wang2025lightgts,
  title={LightGTS: A Lightweight General Time Series Forecasting Model},
  author={Wang, Yihang and Qiu, Yuying and Chen, Peng and Shu, Yang and Rao, Zhongwen and Pan, Lujia and Yang, Bin and Guo, Chenjuan},
  booktitle={International Conference on Machine Learning (ICML)},
  year={2025}
}`
    },
    {
      id: "tsfmbench2025",
      title: "TSFM-Bench: Comprehensive and Unified Benchmarking of Foundation Models for Time Series Forecasting",
      authors: [
        { name: "Zhe Li" },
        { name: "Xiangfei Qiu" },
        { name: "Peng Chen", me: true },
        { name: "Yihang Wang" },
        { name: "Hanyin Cheng" },
        { name: "Yang Shu" },
        { name: "Jilin Hu" },
        { name: "Chenjuan Guo" },
        { name: "Aoying Zhou" },
        { name: "Qingsong Wen" },
        { name: "Christian S. Jensen" },
        { name: "Bin Yang", corr: true }
      ],
      venueShort: "KDD 2025",
      venue: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD), 2025",
      year: 2025,
      selected: false,
      firstAuthor: false,
      tags: ["Foundation Models", "Benchmarks", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2410.11802",
      code: "https://github.com/decisionintelligence/TSFM-Bench",
      image: "./assets/img/FoundTS.png",
      bibtex: `@inproceedings{li2025tsfmbench,
  title={TSFM-Bench: Comprehensive and Unified Benchmarking of Foundation Models for Time Series Forecasting},
  author={Li, Zhe and Qiu, Xiangfei and Chen, Peng and Wang, Yihang and Cheng, Hanyin and Shu, Yang and Hu, Jilin and Guo, Chenjuan and Zhou, Aoying and Wen, Qingsong and Jensen, Christian S. and Yang, Bin},
  booktitle={ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)},
  year={2025}
}`
    },
    {
      id: "aimts2025",
      title: "AimTS: Augmented Series and Image Contrastive Learning for Time Series Classification",
      authors: [
        { name: "Yuxuan Chen" },
        { name: "Shanshan Huang" },
        { name: "Yunyao Cheng" },
        { name: "Peng Chen", me: true },
        { name: "Zhongwen Rao" },
        { name: "Yang Shu", corr: true },
        { name: "Bin Yang" },
        { name: "Lujia Pan" },
        { name: "Chenjuan Guo" }
      ],
      venueShort: "ICDE 2025",
      venue: "IEEE International Conference on Data Engineering (ICDE), 2025",
      year: 2025,
      selected: false,
      firstAuthor: false,
      tags: ["Multimodal"],
      pdf: "https://arxiv.org/pdf/2504.09993",
      code: "https://github.com/decisionintelligence/AimTS",
      blog: "https://mp.weixin.qq.com/s/YQGV0m6zUUGpqUDAlT8DRg",
      image: "./assets/img/aimts.png",
      bibtex: `@inproceedings{chen2025aimts,
  title={AimTS: Augmented Series and Image Contrastive Learning for Time Series Classification},
  author={Chen, Yuxuan and Huang, Shanshan and Cheng, Yunyao and Chen, Peng and Rao, Zhongwen and Shu, Yang and Yang, Bin and Pan, Lujia and Guo, Chenjuan},
  booktitle={IEEE International Conference on Data Engineering (ICDE)},
  year={2025}
}`
    },
    {
      id: "airdualode2025",
      title: "Air Quality Prediction with Physics-Informed Dual Neural ODEs in Open Systems",
      authors: [
        { name: "Jindong Tian" },
        { name: "Yuxuan Liang" },
        { name: "Ronghui Xu" },
        { name: "Peng Chen", me: true },
        { name: "Chenjuan Guo" },
        { name: "Aoying Zhou" },
        { name: "Lujia Pan" },
        { name: "Zhongwen Rao" },
        { name: "Bin Yang", corr: true }
      ],
      venueShort: "ICLR 2025",
      venue: "International Conference on Learning Representations (ICLR), 2025",
      year: 2025,
      selected: false,
      firstAuthor: false,
      tags: ["Forecasting"],
      pdf: "https://arxiv.org/pdf/2410.19892",
      code: "https://github.com/decisionintelligence/Air-DualODE",
      blog: "https://mp.weixin.qq.com/s/hMc5lXuwPS_bryXHt5jhrQ",
      image: "./assets/img/Air_DualODE.png",
      bibtex: `@inproceedings{tian2025airdualode,
  title={Air Quality Prediction with Physics-Informed Dual Neural ODEs in Open Systems},
  author={Tian, Jindong and Liang, Yuxuan and Xu, Ronghui and Chen, Peng and Guo, Chenjuan and Zhou, Aoying and Pan, Lujia and Rao, Zhongwen and Yang, Bin},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2025}
}`
    },
    {
      id: "tsgi2025",
      title: "Towards Measuring and Modeling Geometric Structures in Time Series Forecasting via Image Modality",
      authors: [
        { name: "Mingyang Yu" },
        { name: "Xiahui Guo" },
        { name: "Peng Chen", me: true },
        { name: "Zhenkai Li" },
        { name: "Yang Shu", corr: true }
      ],
      venueShort: "ACM MM 2025",
      venue: "ACM International Conference on Multimedia (ACM MM), 2025",
      year: 2025,
      selected: false,
      firstAuthor: false,
      tags: ["Multimodal", "Forecasting"],
      pdf: "https://arxiv.org/pdf/2507.23253",
      image: "./assets/img/TSGI.png",
      bibtex: `@inproceedings{yu2025tsgi,
  title={Towards Measuring and Modeling Geometric Structures in Time Series Forecasting via Image Modality},
  author={Yu, Mingyang and Guo, Xiahui and Chen, Peng and Li, Zhenkai and Shu, Yang},
  booktitle={ACM International Conference on Multimedia (ACM MM)},
  year={2025}
}`
    },
    {
      id: "pathformer2024",
      title: "Pathformer: Multi-scale Transformers with Adaptive Pathways for Time Series Forecasting",
      authors: [
        { name: "Peng Chen", me: true },
        { name: "Yingying Zhang" },
        { name: "Yunyao Cheng" },
        { name: "Yang Shu", corr: true },
        { name: "Yihang Wang" },
        { name: "Qingsong Wen" },
        { name: "Bin Yang" },
        { name: "Chenjuan Guo" }
      ],
      venueShort: "ICLR 2024",
      venue: "International Conference on Learning Representations (ICLR), 2024",
      year: 2024,
      selected: true,
      firstAuthor: true,
      tags: ["Forecasting"],
      pdf: "https://arxiv.org/pdf/2402.05956",
      code: "https://github.com/decisionintelligence/pathformer",
      blog: "https://mp.weixin.qq.com/s/Bn6CrEPg1PZdGAu04rjEMQ",
      image: "./assets/img/pathformer.png",
      bibtex: `@inproceedings{chen2024pathformer,
  title={Pathformer: Multi-scale Transformers with Adaptive Pathways for Time Series Forecasting},
  author={Chen, Peng and Zhang, Yingying and Cheng, Yunyao and Shu, Yang and Wang, Yihang and Wen, Qingsong and Yang, Bin and Guo, Chenjuan},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2024}
}`
    },
    {
      id: "darf2024",
      title: "Weakly Guided Adaptation for Robust Time Series Forecasting",
      authors: [
        { name: "Yunyao Cheng" },
        { name: "Peng Chen", me: true },
        { name: "Chenjuan Guo", corr: true },
        { name: "Kai Zhao" },
        { name: "Qingsong Wen" },
        { name: "Bin Yang" },
        { name: "Christian S. Jensen" }
      ],
      venueShort: "VLDB 2024",
      venue: "Proceedings of the VLDB Endowment (PVLDB), Vol. 17, 2024",
      year: 2024,
      selected: false,
      firstAuthor: false,
      tags: ["Forecasting"],
      pdf: "https://www.vldb.org/pvldb/vol17/p766-cheng.pdf",
      code: "https://github.com/decisionintelligence/DARF",
      blog: "https://mp.weixin.qq.com/s/UVeAsQ_ysf-1sv3o_6HKAA",
      image: "./assets/img/DARF.png",
      bibtex: `@article{cheng2024darf,
  title={Weakly Guided Adaptation for Robust Time Series Forecasting},
  author={Cheng, Yunyao and Chen, Peng and Guo, Chenjuan and Zhao, Kai and Wen, Qingsong and Yang, Bin and Jensen, Christian S.},
  journal={Proceedings of the VLDB Endowment},
  volume={17},
  number={4},
  pages={766--778},
  year={2024}
}`
    },
    {
      id: "magicscaler2023",
      title: "MagicScaler: Uncertainty-aware, Predictive Autoscaling",
      authors: [
        { name: "Zhicheng Pan" },
        { name: "Yihang Wang" },
        { name: "Yingying Zhang" },
        { name: "Sean Bin Yang" },
        { name: "Yunyao Cheng" },
        { name: "Peng Chen", me: true },
        { name: "Chenjuan Guo" },
        { name: "Qingsong Wen" },
        { name: "Xiduo Tian" },
        { name: "Yunliang Dou" },
        { name: "Zhiqiang Zhou" },
        { name: "Chengcheng Yang" },
        { name: "Aoying Zhou" },
        { name: "Bin Yang", corr: true }
      ],
      venueShort: "VLDB 2023",
      venue: "Proceedings of the VLDB Endowment (PVLDB), Vol. 16, 2023",
      year: 2023,
      selected: false,
      firstAuthor: false,
      tags: ["Forecasting"],
      pdf: "https://www.vldb.org/pvldb/vol16/p3808-yang.pdf",
      blog: "https://mp.weixin.qq.com/s/QvDgfU1_msxTVv8JbDlwYg",
      image: "./assets/img/MagicScaler.png",
      bibtex: `@article{pan2023magicscaler,
  title={MagicScaler: Uncertainty-aware, Predictive Autoscaling},
  author={Pan, Zhicheng and Wang, Yihang and Zhang, Yingying and Yang, Sean Bin and Cheng, Yunyao and Chen, Peng and Guo, Chenjuan and Wen, Qingsong and Tian, Xiduo and Dou, Yunliang and Zhou, Zhiqiang and Yang, Chengcheng and Zhou, Aoying and Yang, Bin},
  journal={Proceedings of the VLDB Endowment},
  volume={16},
  number={12},
  pages={3808--3821},
  year={2023}
}`
    }
  ],

  services: {
    conferences: [
      {
        short: "ICML",
        years: "2026",
        name: "International Conference on Machine Learning",
        url: "https://icml.cc/"
      },
      {
        short: "ICLR",
        years: "2025, 2026",
        name: "International Conference on Learning Representations",
        url: "https://iclr.cc/"
      },
      {
        short: "NeurIPS",
        years: "2025, 2026",
        name: "Conference on Neural Information Processing Systems",
        url: "https://neurips.cc/"
      },
      {
        short: "KDD",
        years: "2026, 2027",
        name: "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
        url: "https://kdd.org/"
      },
      {
        short: "AAAI",
        years: "2026, 2027",
        name: "AAAI Conference on Artificial Intelligence",
        url: "https://aaai.org/"
      },
      {
        short: "WWW",
        years: "2027",
        name: "The ACM Web Conference",
        url: "https://www2027.org/"
      },
      {
        short: "ACM MM",
        years: "2025",
        name: "ACM International Conference on Multimedia",
        url: "https://acmmm2025.org/"
      }
    ],
    journals: [
      {
        short: "TPAMI",
        name: "IEEE Transactions on Pattern Analysis and Machine Intelligence",
        url: "https://www.computer.org/csdl/journal/tp"
      },
      {
        short: "TKDE",
        name: "IEEE Transactions on Knowledge and Data Engineering",
        url: "https://ieeexplore.ieee.org/xpl/mostRecentIssue.jsp?punumber=69"
      },
      {
        short: "TNNLS",
        name: "IEEE Transactions on Neural Networks and Learning Systems",
        url: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=5962385"
      },
      {
        short: "TIST",
        name: "ACM Transactions on Intelligent Systems and Technology",
        url: "https://dl.acm.org/journal/tist"
      },
      {
        short: "TMLR",
        name: "Transactions on Machine Learning Research",
        url: "https://jmlr.org/tmlr/"
      }
    ]
  }
};
