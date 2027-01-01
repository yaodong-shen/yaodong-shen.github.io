export const SITE_DATA = {
  email: "yaodong.shen@seu.edu.cn",
  github: "https://github.com/yaodong-shen",

  ui: {
    en: {
      nav: {
        about: "About",
        news: "News",
        education: "Education",
        experience: "Experience",
        publications: "Publications",
        oss: "Open Source",
        honors: "Honors",
      },
      langSwitch: "中文",
      hero: {
        emailBtn: "Email",
        location: "Nanjing · SEU PALM Lab",
        bioHtml: `
          <p>
            Hi, I'm <strong>Yaodong Shen</strong> (you can also call me <strong>Buduoqiu</strong>).
            I received my B.Eng. from <strong>Hohai University</strong> (Dayu Honors College), and I'm
            now a second-year M.Eng. student at <strong>PALM Lab, Southeast University</strong>, while
            interning with the <strong>Xiaohongshu OneModel</strong> team.
            <button type="button" class="inline-lang-link" data-inline-lang>中文 ↗</button>
          </p>
          <p>
            Earlier at SEU, I worked on partial-label and weakly supervised learning, resulting in a
            <strong>NeurIPS 2026</strong> paper and an <strong>IEEE TPAMI</strong> submission. More
            recently, my focus has shifted toward <strong>LLMs, Agents, and AI Infra</strong>—alongside
            recommendation foundation models and generative recommendation at OneModel—with upcoming
            work targeting <strong>ICML</strong> and core contributions to a <strong>CVPR</strong> submission.
          </p>
          <p>
            Outside academics, I'm closely involved in entrepreneurship and open source: I formed a team
            at Prof. Zexiang Li's <strong>XbotPark</strong> and secured RMB 500K in seed funding, and I
            actively contribute to AI Infra &amp; LLM systems across <strong>vLLM</strong>,
            <strong>PyTorch / TensorRT-LLM / SGLang</strong>, <strong>Ant Group</strong>, and
            <strong>Alibaba / ModelScope</strong> ecosystems. Looking ahead, I hope to build an
            impactful open-source project of my own.
          </p>
        `,
        contactNoteHtml: `Whether it's research collaboration, open-source work, or a casual chat, feel free to reach out anytime at <a href="mailto:yaodong.shen@seu.edu.cn" class="inline-mono-link">yaodong.shen@seu.edu.cn</a><button type="button" class="copy-inline-btn" data-copy-email-inline title="Copy email" aria-label="Copy email"></button>, or find me on <a href="https://github.com/yaodong-shen" target="_blank" rel="noopener noreferrer">GitHub</a>.`,
        copy: "Copy",
        copied: "Copied to clipboard",
      },
      sections: {
        news: "News",
        education: "Education",
        experience: "Experience & Ventures",
        publications: "Selected Publications",
        oss: "Open-Source Contributions",
        honors: "Selected Honors",
      },
      hints: {
        clickCard: "Click any card for details",
        close: "Close",
      },
      pub: {
        actions: {
          abs: "ABS",
          bibtex: "BIBTEX",
          pdf: "PDF",
          openreview: "OPENREVIEW",
          neurips: "NEURIPS",
          code: "CODE",
          copyBib: "Copy BibTeX",
        },
        drawerLabels: {
          abs: "Abstract",
          bibtex: "BibTeX Citation",
        },
        blindStrip: {
          title: "1 Manuscript under Double-Blind Review",
          venue: "CVPR 2027",
          role: "Core Contributor",
          note: "Title & authors withheld during blind review.",
        },
      },
      oss: {
        allLabel: "All",
        mergedBadge: "Merged",
        approvedBadge: "Approved",
        openBadge: "In Review",
        featuredBadge: "Core Focus",
        moreProjects: (n, names) => `+ ${n} more (${names}) →`,
        statsHtml: (merged, active, totalStars) =>
          `<span><strong>${merged}</strong> Featured Merged PRs</span><span>·</span><span><strong>${active}</strong> Core In-Review</span><span>·</span><span><strong>${totalStars}</strong> Repo Stars</span>`,
      },
      honors: {
        expand: (n) => `Show ${n} honors`,
        collapse: "Hide",
      },
      footer: {
        copy: "© 2027 Yaodong Shen",
        updated: "Updated Jan 2027",
      },
      themeNames: {
        system: "Theme: System",
        light: "Theme: Light",
        dark: "Theme: Dark",
      },
    },

    "zh-CN": {
      nav: {
        about: "关于",
        news: "动态",
        education: "教育",
        experience: "经历",
        publications: "论文",
        oss: "开源",
        honors: "荣誉",
      },
      langSwitch: "EN",
      hero: {
        emailBtn: "邮箱",
        location: "南京 · 东南大学 PALM Lab",
        bioHtml: `
          <p>
            Hi，我是<strong>申耀东</strong>，也可以叫我<strong>不多秋</strong>。本科毕业于<strong>河海大学大禹学院</strong>，目前在<strong>东南大学 PALM Lab</strong> 读研二，同时在<strong>小红书 OneModel 团队</strong>实习。
            <button type="button" class="inline-lang-link" data-inline-lang>EN ↗</button>
          </p>
          <p>
            在东大前期主要做偏标记与弱监督学习，目前有一篇 <strong>NeurIPS 2026</strong> 录用和一篇 <strong>IEEE TPAMI</strong> 在投；后面研究重心逐步转向 <strong>LLM、Agent 与 AI Infra</strong>（在小红书 OneModel 也主要参与推荐基础模型与生成式推荐），目前有工作计划投稿 <strong>ICML</strong>，也作为核心成员参与了一篇 <strong>CVPR</strong> 投稿。
          </p>
          <p>
            学业之外，我一直很关注创业和开源：在李泽湘教授的 <strong>XbotPark</strong> 组建团队拿到了首轮 50 万元投资；平时也持续给 <strong>vLLM</strong>、<strong>PyTorch / TensorRT-LLM / SGLang</strong>、<strong>蚂蚁系（TorchTurbo / VSAG）</strong> 及 <strong>阿里系（魔搭 / AgentScope）</strong> 等 AI Infra 与大模型开源社区贡献代码，也期待未来能做出一个真正属于自己的、有影响力的开源项目。
          </p>
        `,
        contactNoteHtml: `无论科研合作、开源共建还是技术交流咨询，都欢迎随时联系我：<a href="mailto:yaodong.shen@seu.edu.cn" class="inline-mono-link">yaodong.shen@seu.edu.cn</a><button type="button" class="copy-inline-btn" data-copy-email-inline title="复制邮箱" aria-label="复制邮箱"></button>，也可以在 <a href="https://github.com/yaodong-shen" target="_blank" rel="noopener noreferrer">GitHub</a> 找到我。`,
        copy: "复制",
        copied: "已复制到剪贴板",
      },
      sections: {
        news: "近期动态",
        education: "教育经历",
        experience: "科研、实习与创业",
        publications: "代表性论文",
        oss: "开源贡献",
        honors: "荣誉与奖项",
      },
      hints: {
        clickCard: "点击卡片查看详情",
        close: "收起",
      },
      pub: {
        actions: {
          abs: "摘要",
          bibtex: "引用",
          pdf: "PDF",
          openreview: "OPENREVIEW",
          neurips: "NEURIPS",
          code: "代码",
          copyBib: "复制 BibTeX",
        },
        drawerLabels: {
          abs: "论文摘要",
          bibtex: "BibTeX 引用",
        },
        blindStrip: {
          title: "另有 1 篇论文在审",
          venue: "CVPR 2027（审稿中）",
          role: "核心成员",
          note: "双盲评审阶段，暂隐去标题与作者顺序。",
        },
      },
      oss: {
        allLabel: "全部方向",
        mergedBadge: "已合并",
        approvedBadge: "已 Approve",
        openBadge: "评审中",
        featuredBadge: "核心方向",
        moreProjects: (n, names) => `还有 ${n} 项（${names}）→`,
        statsHtml: (merged, active, totalStars) =>
          `<span><strong>${merged}</strong> 项精选已合并 PR</span><span>·</span><span><strong>${active}</strong> 项核心评审中</span><span>·</span><span><strong>${totalStars}</strong> 累计 Stars</span>`,
      },
      honors: {
        expand: (n) => `展开 ${n} 项荣誉`,
        collapse: "收起",
      },
      footer: {
        copy: "© 2027 申耀东 · Yaodong Shen",
        updated: "更新于 2027 年 1 月",
      },
      themeNames: {
        system: "主题：跟随系统",
        light: "主题：浅色",
        dark: "主题：深色",
      },
    },
  },

  news: [
    {
      date: "2027.01",
      kind: "internship",
      tag: { en: "Infra", "zh-CN": "开源" },
      text: {
        en: '<span class="news-lead">Open Source!</span> Merged 2 ViT encoder CUDA Graph PRs in <strong>vLLM V1</strong> (<a href="https://github.com/vllm-project/vllm/pull/74543" target="_blank" rel="noopener noreferrer">#74543</a> LLaVA-NeXT, up to 41% lower mean &amp; 43% lower P99 latency on H100; <a href="https://github.com/vllm-project/vllm/pull/78069" target="_blank" rel="noopener noreferrer">#78069</a> Cohere2Vision), alongside merged PRs in <strong>TorchTurbo</strong>, <strong>ling-cookbook</strong>, <strong>Avernet</strong>, and <strong>AntV AVA</strong>, and active AI Infra PRs in <strong>PyTorch</strong>, <strong>TensorRT-LLM</strong>, <strong>SGLang</strong>, <strong>vLLM Ascend</strong>, <strong>veRL</strong>, and <strong>Mooncake</strong>.',
        "zh-CN": '<span class="news-lead">开源进展！</span>在 <strong>vLLM V1</strong> 中贡献的 2 项多模态 ViT 编码器 CUDA Graph PR 正式合入（<a href="https://github.com/vllm-project/vllm/pull/74543" target="_blank" rel="noopener noreferrer">#74543</a> LLaVA-NeXT，H100 均值延迟最高降 41%、P99 降 43%；<a href="https://github.com/vllm-project/vllm/pull/78069" target="_blank" rel="noopener noreferrer">#78069</a> Cohere2Vision），同期完成 <strong>TorchTurbo</strong>、<strong>ling-cookbook</strong>、<strong>Avernet</strong> 与 <strong>AntV AVA</strong> 合入，并在 <strong>PyTorch</strong>、<strong>TensorRT-LLM</strong>、<strong>SGLang</strong>、<strong>vLLM Ascend</strong>、<strong>veRL</strong>、<strong>Mooncake</strong> 持续推进底层修复。',
      },
    },
    {
      date: "2026.09",
      kind: "paper",
      tag: { en: "Paper", "zh-CN": "论文" },
      text: {
        en: '<span class="news-lead">Paper Accepted!</span> Our paper <strong>AdapMatch</strong> (student first author) was accepted to <strong>NeurIPS 2026</strong> — huge thanks to all co-authors! <a href="https://openreview.net/forum?id=eAtYtntHfU" target="_blank" rel="noopener noreferrer">[OpenReview]</a> <a href="https://github.com/yaodong-shen/AdapMatch" target="_blank" rel="noopener noreferrer">[Code]</a>',
        "zh-CN": '<span class="news-lead">论文接收！</span>学生一作论文 <strong>AdapMatch</strong> 被 <strong>NeurIPS 2026</strong> 正式录用，非常感谢各位合作者！<a href="https://openreview.net/forum?id=eAtYtntHfU" target="_blank" rel="noopener noreferrer">[OpenReview]</a> <a href="https://github.com/yaodong-shen/AdapMatch" target="_blank" rel="noopener noreferrer">[代码]</a>',
      },
    },
    {
      date: "2026.09",
      kind: "internship",
      tag: { en: "Intern", "zh-CN": "实习" },
      text: {
        en: '<span class="news-lead">New Internship!</span> Joined the <strong>Xiaohongshu OneModel</strong> team to explore recommendation foundation models and generative recommendation.',
        "zh-CN": '<span class="news-lead">开启实习！</span>正式加入<strong>小红书 OneModel 团队</strong>，和大家一起探索推荐基础模型与大语言生成式推荐。',
      },
    },
    {
      date: "2026.08",
      kind: "venture",
      tag: { en: "Funding", "zh-CN": "融资" },
      text: {
        en: '<span class="news-lead">Seed Funded!</span> Formed our AI × Hardware sleep team at <strong>XbotPark</strong> and passed pitch review for <strong>RMB 500K</strong> in initial funding!',
        "zh-CN": '<span class="news-lead">拿到融资！</span>在 <strong>XbotPark</strong> 组建的 AI 睡眠硬件团队顺利通过立项答辩，拿到<strong>首轮 50 万元</strong>启动资金！',
      },
    },
    {
      date: "2026.05",
      kind: "venture",
      tag: { en: "Selected", "zh-CN": "入选" },
      text: {
        en: '<span class="news-lead">Selected!</span> Admitted to Prof. Zexiang Li\'s <strong>XbotPark</strong> incubation camp (20+ / 1,000+ applicants, ~2%), kicking off our AI × Hardware venture!',
        "zh-CN": '<span class="news-lead">成功入围！</span>从千余名申请者中入选李泽湘教授 <strong>XbotPark</strong> 孵化营（20+ / 1,000+，约 2%），正式踏上 AI 硬件创业探索之旅。',
      },
    },
    {
      date: "2026.03",
      kind: "paper",
      tag: { en: "Preprint", "zh-CN": "投稿" },
      text: {
        en: '<span class="news-lead">New Submission!</span> Submitted <strong>Three Stones, One Bird</strong> (noisy partial-label learning) to <strong>IEEE TPAMI</strong> — fingers crossed!',
        "zh-CN": '<span class="news-lead">新稿投出！</span>噪声偏标记学习工作 <strong>Three Stones, One Bird</strong> 已投稿 <strong>IEEE TPAMI</strong>，期待好消息！',
      },
    },
    {
      date: "2025.09",
      kind: "edu",
      tag: { en: "SEU", "zh-CN": "入学" },
      text: {
        en: '<span class="news-lead">New Chapter!</span> Joined <strong>PALM Lab at Southeast University</strong> — looking forward to the research journey ahead!',
        "zh-CN": '<span class="news-lead">新旅程开启！</span>正式加入<strong>东南大学 PALM Lab</strong>，期待这段科研之旅！',
      },
    },
  ],

  education: [
    {
      id: "seu",
      logo: "./assets/logos/seu.png",
      logoAlt: "Southeast University emblem",
      period: "2025.09 – 2028.06",
      org: { en: "Southeast University", "zh-CN": "东南大学（985）" },
      role: {
        en: "M.Eng. in Software Engineering · PALM Lab",
        "zh-CN": "软件工程硕士 · PALM Lab",
      },
      location: { en: "Nanjing", "zh-CN": "南京" },
      sub: {
        en: "School of Computer Science & Engineering · PALM Lab",
        "zh-CN": "计算机科学与工程学院 · 模式学习与挖掘实验室（PALM）",
      },
      bullets: {
        en: [
          "Working on reliable machine learning under imperfect supervision (partial-label, long-tail, noisy labels) and LLM agent memory.",
          "Student first-author paper AdapMatch accepted at NeurIPS 2026; follow-up works under review at IEEE TPAMI and CVPR 2027.",
        ],
        "zh-CN": [
          "研究方向为不完备监督下的可靠机器学习（偏标记、长尾、噪声标签）与大模型 Agent Memory。",
          "学生一作论文 AdapMatch 录用于 NeurIPS 2026，另有两篇工作分别在投 IEEE TPAMI 与 CVPR 2027。",
        ],
      },
      tags: {
        en: ["PALM Lab", "Reliable ML", "Agent Memory", "NeurIPS 2026"],
        "zh-CN": ["PALM 实验室", "可靠机器学习", "Agent Memory", "NeurIPS 2026"],
      },
    },
    {
      id: "hhu",
      logo: "./assets/logos/hhu-emblem.png",
      logoAlt: "Hohai University emblem",
      period: "2021.09 – 2025.06",
      org: { en: "Hohai University", "zh-CN": "河海大学（211）" },
      role: {
        en: "B.Eng. in Computer Science · Dayu Honors College",
        "zh-CN": "计算机科学与技术本科 · 大禹学院",
      },
      location: { en: "Nanjing", "zh-CN": "南京" },
      sub: {
        en: "Dayu Honors College (Honors Talent Program)",
        "zh-CN": "大禹学院（拔尖人才培养学院）",
      },
      bullets: {
        en: [
          "GPA 4.65 / 5.00, ranked 3rd in major.",
          "Received the National Scholarship (Top 2 in School) and National Second Prize at the China Software Cup.",
        ],
        "zh-CN": [
          "本科 GPA 4.65 / 5.00，专业第三。",
          "获国家奖学金（全院前二）、中国软件杯全国二等奖。",
        ],
      },
      tags: {
        en: ["GPA 4.65/5.00", "Rank 3", "National Scholarship"],
        "zh-CN": ["GPA 4.65/5.00", "专业第三", "国家奖学金"],
      },
    },
  ],

  experience: [
    {
      id: "xhs-onemodel",
      logo: "./assets/logos/xhs.svg",
      logoAlt: "Xiaohongshu logo",
      logoPad: true,
      period: "2026.09 – Present",
      org: { en: "Xiaohongshu · OneModel", "zh-CN": "小红书 · OneModel" },
      role: {
        en: "Research Intern · Foundation RecSys",
        "zh-CN": "算法实习生 · 推荐基础模型",
      },
      location: { en: "Intern", "zh-CN": "实习" },
      sub: {
        en: "Xiaohongshu OneModel Team · Recommendation Foundation Models & Generative Rec",
        "zh-CN": "小红书 OneModel 团队 · 推荐基础模型与大语言生成式推荐",
      },
      bullets: {
        en: [
          "Working on unified recommendation foundation models and model architecture iterations within the OneModel team.",
          "Exploring LLM-based generative recommendation approaches at industrial scale.",
        ],
        "zh-CN": [
          "在小红书 OneModel 团队参与统一推荐基础模型与核心模型架构演进。",
          "探索大语言生成式推荐（Generative Recommendation）在大规模工业场景下的落地方式。",
        ],
      },
      tags: {
        en: ["OneModel", "Foundation Model", "Model Architecture", "Generative Rec"],
        "zh-CN": ["OneModel", "推荐基础模型", "模型架构", "生成式推荐"],
      },
    },
    {
      id: "palm",
      logo: "./assets/logos/palm.png",
      logoAlt: "PALM Lab emblem",
      period: "2025 – Present",
      org: { en: "PALM Lab · SEU", "zh-CN": "东南大学 PALM Lab" },
      role: { en: "Graduate Researcher", "zh-CN": "研究生科研" },
      location: { en: "Nanjing", "zh-CN": "南京" },
      sub: {
        en: "Pattern Learning and Mining Lab · Reliable ML & Agent Memory",
        "zh-CN": "模式学习与挖掘实验室 · 可靠机器学习与智能体记忆",
      },
      bullets: {
        en: [
          "Conducted theoretical and empirical work on bias decoupling under unknown distributions (NeurIPS 2026) and bound-guided noisy PLL (IEEE TPAMI under review).",
          "Core contributor on a manuscript under review at CVPR 2027, alongside ongoing work on LLM agent memory.",
        ],
        "zh-CN": [
          "完成未知类别分布偏差解耦（NeurIPS 2026）与泛化误差界引导的噪声偏标记学习（IEEE TPAMI 审稿中）。",
          "作为核心成员参与 CVPR 2027 在投工作，同时跟进 LLM Agent Memory 方向。",
        ],
      },
      tags: {
        en: ["Weak Supervision", "Long-Tail", "Generalization Bounds", "Agent Memory"],
        "zh-CN": ["弱监督学习", "长尾分布", "泛化误差界", "Agent Memory"],
      },
    },
    {
      id: "xbotpark",
      logo: "./assets/logos/xbotpark-icon.png",
      logoAlt: "XbotPark logo",
      logoPad: true,
      period: "2026.05 – Present",
      org: { en: "XbotPark · AI × Hardware", "zh-CN": "XbotPark · AI × 硬件" },
      role: { en: "Co-founder · Product & Tech", "zh-CN": "联合创始人 · 产品与技术" },
      location: { en: "Songshan Lake", "zh-CN": "松山湖" },
      sub: {
        en: "Prof. Zexiang Li's XbotPark · Top ~2% Selected · RMB 500K Seed Funding",
        "zh-CN": "李泽湘教授 XbotPark 孵化营（20+ / 1,000+）· 首轮 50 万元",
      },
      bullets: {
        en: [
          "Selected into XbotPark in May 2026 (~2% acceptance); formed our founding team and secured RMB 500K in initial seed funding in August 2026 for an AI sleep-intervention hardware product.",
          "Also built Fingertip Spark (Anhui Top 10 Digital Culture Innovation Case) and AI personalized growth reports used across 3 kindergartens in Nanjing (500+ families).",
        ],
        "zh-CN": [
          "2026 年 5 月入选 XbotPark 孵化营（1,000+ 进 20+），8 月组建 AI 睡眠硬件团队并通过答辩拿到首轮 50 万元启动资金。",
          "另做过「指尖星火」青年科创（安徽数字文旅十佳案例）以及落地南京 3 所幼儿园的 AI 成长报告服务（500+ 家庭）。",
        ],
      },
      tags: {
        en: ["AI × Hardware", "RMB 500K Seed", "Product Practice"],
        "zh-CN": ["AI × 硬件", "首轮 50 万", "产品实践"],
      },
    },
  ],

  publications: [
    {
      id: "adapmatch",
      title: "AdapMatch: Adaptive Bias Decoupling for Semi-Supervised Partial Label Learning under Unknown Class Distributions",
      titleZh: "未知类别分布下半监督偏标记学习的自适应偏差解耦",
      authors: [
        { name: "Yuheng Jia*" },
        { name: "Yaodong Shen*", self: true },
        { name: "Jiahao Jiang" },
        { name: "Hui Liu" },
        { name: "Junhui Hou†" },
      ],
      venueDetail: {
        en: "NeurIPS 2026 (Main Track, Poster)",
        "zh-CN": "NeurIPS 2026（Main Track, Poster）",
      },
      badges: [
        { text: "CCF-A", cls: "badge-ccfa" },
        { text: { en: "Student 1st Author", "zh-CN": "学生一作" }, cls: "badge-primary" },
      ],
      thumb: "./assets/adapmatch-framework.webp",
      thumbCaption: {
        en: "AdapMatch dual-branch framework: Distribution-Aware Selector (DAS) and Calibration-Aware Disambiguator (CAD) connected by a self-correcting class prior.",
        "zh-CN": "AdapMatch 双分支框架：分布感知准入（DAS）与先验校准消歧（CAD）通过自校正类别先验形成闭环。",
      },
      abstract: {
        en: "In semi-supervised partial label learning (SSPLL) under unknown long-tailed class distributions, high-confidence pseudo-label selection and candidate-label disambiguation reinforce each other's bias—oversampling head classes while gradually dropping tail classes. AdapMatch decouples both biases via a Distribution-Aware Selector (DAS) and Calibration-Aware Disambiguator (CAD) linked by an EMA-updated class prior. Across five visual benchmarks (CIFAR-10/100/100H, STL-10, ImageNet-127), it reaches 82.46% on CIFAR-10 (γ=10, q=0.7) and improves over prior SSPLL/LTSSL methods by up to 41.31 percentage points.",
        "zh-CN": "在未知长尾类别分布的半监督偏标记学习（SSPLL）中，高置信伪标签筛选与候选标签消歧会相互放大偏差，导致头部类过采样、尾部类样本逐渐流失。AdapMatch 通过分布感知准入（DAS）与先验校准消歧（CAD）解耦两类偏差，并借助 EMA 类别先验估计构成自校正闭环。在 CIFAR-10/100/100H、STL-10 和 ImageNet-127 五个基准上，较代表性方法最高提升 41.31 个百分点（CIFAR-10 γ=10, q=0.7 达 82.46%）。",
      },
      bibtex: `@inproceedings{jia2026adapmatch,
  title     = {AdapMatch: Adaptive Bias Decoupling for Semi-Supervised Partial Label Learning under Unknown Class Distributions},
  author    = {Jia, Yuheng and Shen, Yaodong and Jiang, Jiahao and Liu, Hui and Hou, Junhui},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  url       = {https://openreview.net/forum?id=eAtYtntHfU}
}`,
      links: {
        pdf: "./assets/adapmatch-paper.pdf",
        openreview: "https://openreview.net/forum?id=eAtYtntHfU",
        neurips: "https://neurips.cc/virtual/2026/loc/sydney/poster/150939",
        code: "https://github.com/yaodong-shen/AdapMatch",
      },
    },
    {
      id: "plrc",
      title: "Three Stones, One Bird: Generalization Error Bound Guided Noisy Partial Label Learning",
      titleZh: "泛化误差界指导的噪声偏标记学习",
      authors: [
        { name: "Yuheng Jia" },
        { name: "Yaodong Shen", self: true },
        { name: "Xiaorui Peng" },
        { name: "Ran Wang" },
        { name: "Min-Ling Zhang" },
      ],
      venueDetail: {
        en: "IEEE TPAMI (Under Review)",
        "zh-CN": "IEEE TPAMI（审稿中）",
      },
      badges: [
        { text: "CCF-A", cls: "badge-ccfa" },
        { text: "SCI-Q1", cls: "badge-q1" },
        { text: { en: "Under Review", "zh-CN": "审稿中" }, cls: "badge-amber" },
      ],
      thumb: "./assets/prism-framework.webp",
      thumbCaption: {
        en: "Generalization-bound-guided noisy partial label learning: early-confidence optimal transport alignment, progressive ECK separation, and adaptive candidate-set reconstruction.",
        "zh-CN": "泛化误差界指导的噪声偏标记学习：早期置信度最优传输对齐、渐进式样本分离与自适应候选集重构。",
      },
      abstract: {
        en: "When annotation noise excludes the ground-truth label from a candidate set, standard partial-label disambiguation breaks down. We derive a generalization error bound for noisy partial label learning linking excess risk to label noise rate (ε), candidate-set ambiguity (α), and class-prior mismatch (ΔTV), leading to a unified plug-in framework combining optimal-transport distribution alignment, progressive sample separation, and instance-adaptive candidate reconstruction. Across seven synthetic, fine-grained, and real crowdsourced benchmarks, it reaches 93.96% on CIFAR-10 (η=0.5, γ=0.4), outperforming PiCO+ by up to 18.37 percentage points.",
        "zh-CN": "当标注噪声导致真实标签不在候选集中时，常规偏标记消歧会直接失效。本文推导了面向噪声偏标记学习（NPLL）的泛化误差界，将超额风险刻画为噪声率（ε）、候选集冗余度（α）与类别先验偏移（ΔTV），据此给出早期置信度最优传输对齐、渐进式噪声分离与实例自适应候选集重构的统一框架。在 7 个合成、细粒度及真实众包数据集上较主流方法最高提升 18.37 个百分点（CIFAR-10 达 93.96%）。",
      },
      bibtex: `@article{jia2026threestones,
  title   = {Three Stones, One Bird: Generalization Error Bound Guided Noisy Partial Label Learning},
  author  = {Jia, Yuheng and Shen, Yaodong and Peng, Xiaorui and Wang, Ran and Zhang, Min-Ling},
  journal = {IEEE Transactions on Pattern Analysis and Machine Intelligence (Under Review)},
  year    = {2026}
}`,
      links: {},
    },
  ],

  ossEcosystems: [
    {
      id: "serving",
      featured: true,
      logo: "./assets/logos/vllm-project.png",
      title: { en: "LLM Serving & Inference Engines", "zh-CN": "大模型推理引擎（核心）" },
      shortTab: { en: "Inference Engines", "zh-CN": "推理引擎" },
      summary: {
        en: "ViT CUDA Graph serving in vLLM V1 (2 merged), speculative decoding in vLLM Ascend & TensorRT-LLM, SGLang scheduler, and Triton kernels.",
        "zh-CN": "vLLM V1 多模态 CUDA Graph（2 项已合并）、昇腾与 TensorRT-LLM 投机解码、SGLang 调度器及 Triton 算子修复。",
      },
      previewLimit: 4,
      items: [
        {
          name: "vllm-project/vllm",
          shortName: "vLLM",
          logo: "./assets/logos/vllm-project.png",
          stars: 100015,
          pr: "#74543, #78069",
          status: "merged",
          mergedCount: 2,
          prUrl: "https://github.com/vllm-project/vllm/pulls?q=is%3Apr+author%3Ayaodong-shen",
          repoUrl: "https://github.com/vllm-project/vllm",
          desc: {
            en: "Merged 2 ViT encoder CUDA Graph PRs in vLLM V1 for LLaVA-NeXT (#74543, 12–41% lower mean / 35–43% lower P99 latency on H100) and Cohere2Vision (#78069), with 3 follow-up V1 core & multimodal CG PRs (#78061, #78064, #78726) in review.",
            "zh-CN": "在 vLLM V1 合入 2 项 ViT 编码器 CUDA Graph 支持：LLaVA-NeXT（#74543，H100 均值延迟降 12–41%、P99 降 35–43%）与 Cohere2Vision（#78069）；另有 3 项 V1 Core 与多模态 CG PR（#78061/#78064/#78726）评审中。",
          },
        },
        {
          name: "vllm-project/vllm-ascend",
          shortName: "vLLM Ascend",
          logo: "./assets/logos/vllm-project.png",
          stars: 3617,
          pr: "#29712",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/vllm-project/vllm-ascend/pull/29712",
          repoUrl: "https://github.com/vllm-project/vllm-ascend",
          desc: {
            en: "Honored standalone draft TP=1 replication on target TP > 1 ranks in Huawei Ascend MRV2 with rank-local TP isolation, compile-cache keys, and fast-fail validation.",
            "zh-CN": "修复华为昇腾 MRV2 投机解码忽略 draft_tensor_parallel_size=1 的问题，实现单卡复制隔离、编译缓存键隔离与不支持配置快速失败校验。",
          },
        },
        {
          name: "NVIDIA/TensorRT-LLM",
          shortName: "TensorRT-LLM",
          logo: "./assets/logos/NVIDIA.png",
          stars: 15434,
          pr: "#25084",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/NVIDIA/TensorRT-LLM/pull/25084",
          repoUrl: "https://github.com/NVIDIA/TensorRT-LLM",
          desc: {
            en: "Fixed per-request state leaks and request-ID reuse corruption in NGramPoolManager, plus a falsy py_batch_idx == 0 draft sort-order bug in NGramDrafter.",
            "zh-CN": "修复投机解码 NGramPoolManager 每请求状态泄漏与 request_id 复用污染，以及 NGramDrafter 对 py_batch_idx==0 误判 falsy 导致的批排序错位。",
          },
        },
        {
          name: "sgl-project/sglang",
          shortName: "SGLang",
          logo: "./assets/logos/sgl-project.png",
          stars: 40370,
          pr: "#62806",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/sgl-project/sglang/pull/62806",
          repoUrl: "https://github.com/sgl-project/sglang",
          desc: {
            en: "Prevented the scheduler from dropping pending chunked-prefill abort signals during request retraction.",
            "zh-CN": "修复 SGLang 调度器在请求 retraction 回退时丢失待处理 chunked-prefill abort 信号的问题。",
          },
        },
        {
          name: "PaddlePaddle/FastDeploy",
          shortName: "FastDeploy",
          logo: "./assets/logos/PaddlePaddle.png",
          stars: 3726,
          pr: "#8138",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/PaddlePaddle/FastDeploy/pull/8138",
          repoUrl: "https://github.com/PaddlePaddle/FastDeploy",
          desc: {
            en: "Cast Triton batch-invariant mean_kernel block loads to FP32 before reduction to prevent FP16 overflow to +inf/NaN, and forwarded dtype in single-axis mean calls.",
            "zh-CN": "将 Triton 批不变算子 mean_kernel 的块加载转为 FP32 再规约以消除 FP16 溢出为 +inf/NaN，并修复单轴调用丢弃 dtype 参数的缺陷。",
          },
        },
      ],
    },
    {
      id: "systems",
      featured: true,
      logo: "./assets/logos/pytorch.png",
      title: { en: "Training, RL & Systems Kernels", "zh-CN": "分布式训练、RL 与底层内核（核心）" },
      shortTab: { en: "Training & Kernels", "zh-CN": "训练与内核" },
      summary: {
        en: "PyTorch FSDP2/pipelining, TorchTurbo SFT, VSAG C++/CUDA vector kernels, Mooncake RL store, veRL telemetry, and AngelSlim INT8 quantization.",
        "zh-CN": "PyTorch 流水线与 FSDP2、TorchTurbo 训练、VSAG C++/CUDA 内核、Mooncake RL 存储、veRL 遥测与 AngelSlim 量化。",
      },
      previewLimit: 4,
      items: [
        {
          name: "inclusionAI/TorchTurbo",
          shortName: "TorchTurbo",
          logo: "./assets/logos/inclusionAI.png",
          stars: 56,
          pr: "#113",
          status: "merged",
          mergedCount: 1,
          prUrl: "https://github.com/inclusionAI/TorchTurbo/pull/113",
          repoUrl: "https://github.com/inclusionAI/TorchTurbo",
          desc: {
            en: "Merged Ling-3.0-tiny CUDA BF16 SFT support & FSDP2 EP DCP checkpoint resume fix (#113); follow-up CUDA memory & MFU optimization (#114) in review.",
            "zh-CN": "合入 Ling-3.0-tiny CUDA BF16 全流程 SFT 与 FSDP2 EP DCP 断点续训修复（#113）；另有显存与 MFU 优化（#114）评审中。",
          },
        },
        {
          name: "antgroup/vsag",
          shortName: "VSAG",
          logo: "./assets/logos/antgroup.png",
          stars: 526,
          pr: "#3718–#3722",
          status: "approved",
          activeCount: 4,
          prUrl: "https://github.com/antgroup/vsag/pulls/yaodong-shen",
          repoUrl: "https://github.com/antgroup/vsag",
          desc: {
            en: "4 C++/CUDA PRs: FP16 bounded-memory E-Means, optional FP32 CUDA training backend, SIMQ multi-vector C API for pyvsag, and parallel HGraph GetStats optimization.",
            "zh-CN": "4 项 C++/CUDA 底层 PR：E-Means FP16 有界内存与可选 FP32 CUDA 训练后端、pyvsag SIMQ 多向量 C API、HGraph GetStats 并行优化。",
          },
        },
        {
          name: "pytorch/pytorch",
          shortName: "PyTorch",
          logo: "./assets/logos/pytorch.png",
          stars: 106631,
          pr: "#211717",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/pytorch/pytorch/pull/211717",
          repoUrl: "https://github.com/pytorch/pytorch",
          desc: {
            en: "Unsharded nested FSDP2 modules before pipelining split backward passes (backward_input / backward_weight) to fix distributed pipeline-parallel correctness.",
            "zh-CN": "修复分布式 Pipeline Parallelism 与嵌套 FSDP2 组合时 split backward 前未对嵌套模块 unshard 的问题。",
          },
        },
        {
          name: "kvcache-ai/Mooncake",
          shortName: "Mooncake",
          logo: "./assets/logos/kvcache-ai.png",
          stars: 7410,
          pr: "#6934, #7059",
          status: "open",
          activeCount: 2,
          prUrl: "https://github.com/kvcache-ai/Mooncake/pulls?q=is%3Apr+author%3Ayaodong-shen",
          repoUrl: "https://github.com/kvcache-ai/Mooncake",
          desc: {
            en: "Fixed RL Weight Store StoreBufferRegistration pin leaks & non-idempotent drain retries (#6934), and added HF3FS DFS I/O wait timeout, stale regfd eviction, and remount recovery (#7059).",
            "zh-CN": "修复 RL 权重 Store 的 StoreBufferRegistration pin 泄漏与非幂等 drain 重试（#6934），并为 HF3FS 存储补齐 I/O 超时、失效 regfd 淘汰与重挂载恢复（#7059）。",
          },
        },
        {
          name: "verl-project/verl",
          shortName: "veRL",
          logo: "./assets/logos/verl-project.png",
          stars: 24729,
          pr: "#9604, #9593",
          status: "open",
          activeCount: 2,
          prUrl: "https://github.com/verl-project/verl/pulls?q=is%3Apr+author%3Ayaodong-shen",
          repoUrl: "https://github.com/verl-project/verl",
          desc: {
            en: "Added unified vLLM & SGLang EndpointTelemetry snapshot collection (#9604) and fixed parked request wakeup on abort_all_requests (#9593).",
            "zh-CN": "为 vLLM/SGLang Rollout 新增统一 EndpointTelemetry 采集契约（#9604），并修复 abort_all_requests 场景下挂起请求唤醒缺陷（#9593）。",
          },
        },
        {
          name: "Tencent/AngelSlim",
          shortName: "AngelSlim",
          logo: "./assets/logos/Tencent.png",
          stars: 1880,
          pr: "#468",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/Tencent/AngelSlim/pull/468",
          repoUrl: "https://github.com/Tencent/AngelSlim",
          desc: {
            en: "Fixed silent INT8 activation quantization bypass in QDQModule/QLinear, per-channel (out, 1) scale blowup, and 127× scale double-division during QAT export.",
            "zh-CN": "修复 INT8 量化导出与推理 3 处静默数值错误：QDQModule/QLinear 激活量化丢弃、per-channel scale 维度膨胀及 QAT 导出 127× 二次缩放。",
          },
        },
      ],
    },
    {
      id: "training-agent",
      featured: false,
      logo: "./assets/logos/modelscope.png",
      title: { en: "Fine-Tuning, Eval & Multi-Agent", "zh-CN": "微调、评测与多智能体生态" },
      shortTab: { en: "Eval & Agent", "zh-CN": "微调与 Agent" },
      summary: {
        en: "Merged contributions across ModelScope, EleutherAI, AgentScope, and inclusionAI.",
        "zh-CN": "魔搭、EleutherAI、通义 AgentScope 与 inclusionAI 等社区已合并贡献。",
      },
      previewLimit: 3,
      items: [
        {
          name: "modelscope/ms-swift",
          shortName: "ms-swift",
          logo: "./assets/logos/modelscope.png",
          stars: 16399,
          pr: "#9832",
          status: "merged",
          prUrl: "https://github.com/modelscope/ms-swift/pull/9832",
          repoUrl: "https://github.com/modelscope/ms-swift",
          desc: {
            en: "Preserved explicit PEFT LoRA dtype during model initialization.",
            "zh-CN": "修复微调初始化时显式 PEFT LoRA dtype 被覆盖的问题。",
          },
        },
        {
          name: "EleutherAI/lm-evaluation-harness",
          shortName: "LM Eval Harness",
          logo: "./assets/logos/EleutherAI.png",
          stars: 14800,
          pr: "#3959",
          status: "merged",
          prUrl: "https://github.com/EleutherAI/lm-evaluation-harness/pull/3959",
          repoUrl: "https://github.com/EleutherAI/lm-evaluation-harness",
          desc: {
            en: "Added think_end_token support for reasoning-model chat completions evaluation.",
            "zh-CN": "为推理模型评测补齐 chat completions 的 think_end_token 支持。",
          },
        },
        {
          name: "agentscope-ai/agentscope",
          shortName: "AgentScope",
          logo: "./assets/logos/agentscope-ai.png",
          stars: 38210,
          pr: "#2544",
          status: "merged",
          prUrl: "https://github.com/agentscope-ai/agentscope/pull/2544",
          repoUrl: "https://github.com/agentscope-ai/agentscope",
          desc: {
            en: "Fixed multi-agent pipeline to honor verifier context reset across turns.",
            "zh-CN": "修复多智能体流水线验证器上下文重置不生效的问题。",
          },
        },
        {
          name: "inclusionAI/ling-cookbook",
          shortName: "ling-cookbook",
          logo: "./assets/logos/inclusionAI.png",
          stars: 78,
          pr: "#32",
          status: "merged",
          prUrl: "https://github.com/inclusionAI/ling-cookbook/pull/32",
          repoUrl: "https://github.com/inclusionAI/ling-cookbook",
          desc: {
            en: "Contributed Ling-3.0-tiny Scientific Claim Verifier BF16 Surgical MoE LoRA fine-tuning recipe.",
            "zh-CN": "贡献 Ling-3.0-tiny 科学声明核查 BF16 Surgical MoE LoRA 微调实践方案。",
          },
        },
        {
          name: "inclusionAI/Avernet",
          shortName: "Avernet",
          logo: "./assets/logos/inclusionAI.png",
          stars: 634,
          pr: "#5319",
          status: "merged",
          prUrl: "https://github.com/inclusionAI/Avernet/pull/5319",
          repoUrl: "https://github.com/inclusionAI/Avernet",
          desc: {
            en: "Integrated Microsoft AutoGen (autogen-agentchat) single-box undercover player into Avernet.",
            "zh-CN": "为多智能体博弈框架 Avernet 接入 Microsoft AutoGen（autogen-agentchat）玩家实现。",
          },
        },
        {
          name: "antvis/AVA",
          shortName: "AntV AVA",
          logo: "./assets/logos/antvis.png",
          stars: 1763,
          pr: "#1175",
          status: "merged",
          prUrl: "https://github.com/antvis/AVA/pull/1175",
          repoUrl: "https://github.com/antvis/AVA",
          desc: {
            en: "Contributed LLM serving tail-latency (TTFT/TPOT/P99) and multi-metric cost audit case pack.",
            "zh-CN": "贡献《LLM 推理服务尾延迟（TTFT/TPOT/P99）与多维成本审计》案例包。",
          },
        },
      ],
    },
    {
      id: "doc-vector",
      featured: false,
      logo: "./assets/logos/docling-project.png",
      title: { en: "Document, Vector & Voice Infra", "zh-CN": "文档解析、向量与语音生态" },
      shortTab: { en: "Data & Voice", "zh-CN": "文档与向量" },
      summary: {
        en: "Selected contributions to production document parsing, multimodal vector storage, and voice/app frameworks.",
        "zh-CN": "文档解析流水线、多模态向量存储与语音/应用编排框架精选贡献。",
      },
      previewLimit: 3,
      items: [
        {
          name: "docling-project/docling",
          shortName: "Docling",
          logo: "./assets/logos/docling-project.png",
          stars: 72697,
          pr: "#3954",
          status: "merged",
          prUrl: "https://github.com/docling-project/docling/pull/3954",
          repoUrl: "https://github.com/docling-project/docling",
          desc: {
            en: "Recorded MLX generated token counts accurately in the VLM pipeline.",
            "zh-CN": "修复文档解析 VLM 流水线中 MLX 生成 token 计数缺失问题。",
          },
        },
        {
          name: "lancedb/lancedb",
          shortName: "LanceDB",
          logo: "./assets/logos/lancedb.png",
          stars: 12181,
          pr: "#3699",
          status: "merged",
          prUrl: "https://github.com/lancedb/lancedb/pull/3699",
          repoUrl: "https://github.com/lancedb/lancedb",
          desc: {
            en: "Exposed configurable streaming transform parallelism in Python SDK.",
            "zh-CN": "为嵌入式多模态向量库 Python SDK 新增流式变换并行度配置。",
          },
        },
        {
          name: "livekit/agents",
          shortName: "LiveKit Agents",
          logo: "./assets/logos/livekit.png",
          stars: 16154,
          pr: "#6501",
          status: "merged",
          prUrl: "https://github.com/livekit/agents/pull/6501",
          repoUrl: "https://github.com/livekit/agents",
          desc: {
            en: "Exposed realtime voice provider request IDs for observability.",
            "zh-CN": "在实时语音 Agent 框架中暴露上游请求 ID。",
          },
        },
        {
          name: "Unstructured-IO/unstructured",
          shortName: "Unstructured",
          logo: "./assets/logos/Unstructured-IO.png",
          stars: 16068,
          pr: "#4416",
          status: "open",
          activeCount: 1,
          prUrl: "https://github.com/Unstructured-IO/unstructured/pull/4416",
          repoUrl: "https://github.com/Unstructured-IO/unstructured",
          desc: {
            en: "Extracted tables embedded in DOCX text boxes with full AlternateContent, tracked-revision, and cell/header/footer fidelity.",
            "zh-CN": "实现 DOCX 文本框内嵌表格提取，完整处理 AlternateContent、修订跟踪与单元格/页眉页脚边界场景。",
          },
        },
        {
          name: "langgenius/dify",
          shortName: "Dify",
          logo: "./assets/logos/langgenius.png",
          stars: 164077,
          pr: "#48530",
          status: "merged",
          prUrl: "https://github.com/langgenius/dify/pull/48530",
          repoUrl: "https://github.com/langgenius/dify",
          desc: {
            en: "Refactored TiDBVector test construction through its real initializer.",
            "zh-CN": "重构 TiDBVector 单元测试构造路径。",
          },
        },
        {
          name: "alibaba/open-code-review",
          shortName: "open-code-review",
          logo: "./assets/logos/alibaba.png",
          stars: 62472,
          pr: "#1448",
          status: "merged",
          prUrl: "https://github.com/alibaba/open-code-review/pull/1448",
          repoUrl: "https://github.com/alibaba/open-code-review",
          desc: {
            en: "Added F# language review rules and parser integration.",
            "zh-CN": "新增 F# 语言审查规则与解析支持。",
          },
        },
      ],
    },
  ],

  honors: [
    {
      title: { en: "National Scholarship", "zh-CN": "国家奖学金" },
      sub: { en: "Top 2 in School · Ministry of Education", "zh-CN": "全院前二 · 教育部" },
      detail: {
        en: "Awarded for undergraduate academic excellence (GPA 4.65/5.00, Rank 3 at Dayu Honors College, Hohai University).",
        "zh-CN": "本科期间以 GPA 4.65/5.00、大禹学院专业第三及科研竞赛成绩获评国家奖学金（全院前二）。",
      },
    },
    {
      title: { en: "China Software Cup — National 2nd Prize", "zh-CN": "中国软件杯全国二等奖" },
      sub: { en: "National Collegiate Software Design Competition", "zh-CN": "全国大学生软件设计大赛" },
      detail: {
        en: "Won National Second Prize in the China Software Cup for end-to-end software design and algorithmic implementation.",
        "zh-CN": "获中国软件杯大学生软件设计大赛全国二等奖。",
      },
    },
    {
      title: { en: "XbotPark Seed Funding (RMB 500K)", "zh-CN": "XbotPark 首轮立项（50 万元）" },
      sub: { en: "Top ~2% (20+ / 1,000+) · 2026.08", "zh-CN": "20+ / 1,000+（~2%）· 2026.08" },
      detail: {
        en: "Selected into Prof. Zexiang Li's XbotPark incubation camp in May 2026 (~2%), formed the founding team, and passed pitch review for RMB 500K initial funding in August 2026.",
        "zh-CN": "2026 年 5 月入选 XbotPark 孵化营，8 月组建 AI 睡眠硬件团队并通过答辩拿到首轮 50 万元启动资金。",
      },
    },
    {
      title: { en: "Top 10 Digital Culture Innovation Case", "zh-CN": "安徽数字文旅技术创新十佳案例" },
      sub: { en: "Fingertip Spark · 2026", "zh-CN": "「指尖星火」青年科创 · 2026" },
      detail: {
        en: "Provincial recognition for combining an online knowledge platform with offline interactive youth science experiences.",
        "zh-CN": "参与产品规划与体验设计，打造线上线下融合的青年科创项目并获省级十佳创新案例。",
      },
    },
  ],
};
