export type Locale = "en" | "vi";

export type ProjectCategory = "all" | "automation" | "fullstack";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  badge: {
    en: string;
    vi: string;
  };
  badgeColor: "blue" | "indigo" | "slate";
  title: string;
  summary: {
    en: string;
    vi: string;
  };
  details: {
    en: string[];
    vi: string[];
  };
  tech: string[];
  metric: {
    en: string;
    vi: string;
  };
  period: string;
  role: {
    en: string;
    vi: string;
  };
  repoUrl?: string;
  demoUrl?: string;
  benchmarks?: {
    label: string;
    value: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: {
    en: string;
    vi: string;
  };
  company: string;
  location: {
    en: string;
    vi: string;
  };
  tech: string[];
  highlights: {
    en: string[];
    vi: string[];
  };
}

export interface SkillGroup {
  id: string;
  title: {
    en: string;
    vi: string;
  };
  items: string[];
}

export interface CertificateItem {
  name: string;
  issuer: string;
  url: string;
  tag: string;
}

export const PROFILE = {
  brand: "Thanh410",
  fullName: "Nguyen Tuan Thanh",
  email: "inode410@gmail.com",
  githubUrl: "https://github.com/Thanh410",
  githubHandle: "github.com/Thanh410",
  location: {
    en: "District 7, Ho Chi Minh City",
    vi: "Quận 7, TP. Hồ Chí Minh",
  },
  cvFiles: {
    fullstack: {
      href: "/cv/Nguyen-Tuan-Thanh-Fullstack-CV.pdf",
      label: {
        en: "Fullstack Developer CV (PDF)",
        vi: "CV Fullstack Developer (PDF)",
      },
      subtitle: {
        en: "NestJS, Next.js, Node.js, DevOps",
        vi: "NestJS, Next.js, Node.js, DevOps",
      },
    },
    ai: {
      href: "/cv/Nguyen-Tuan-Thanh-AI-Automation-CV.pdf",
      label: {
        en: "AI & Automation Engineer CV (PDF)",
        vi: "CV AI & Automation Engineer (PDF)",
      },
      subtitle: {
        en: "n8n, LLM Agents, RAG, Apps Script",
        vi: "n8n, LLM Agents, RAG, Apps Script",
      },
    },
  },
  education: {
    school: "Dong Nai Technology and Engineering College",
    shortSchool: "Dong Nai College",
    period: "09/2019 – 08/2021",
    shortPeriod: "2019–2021",
    major: {
      en: "Major: Information Technology",
      vi: "Chuyên ngành: Công nghệ Thông tin",
    },
  },
  certificates: [
    {
      name: "DevOps Engineering Certificate",
      issuer: "DevOpsEdu",
      url: "https://devopsedu.vn/chung-chi-gia-su-2?cert_hash=40ef10148794ccda",
      tag: "CI/CD · Docker · Infra",
    },
    {
      name: "Introduction to Linux (LFS101)",
      issuer: "The Linux Foundation",
      url: "https://drive.google.com/file/d/1E9uldPwOr7gydTywcPX_TE_Ris3-214F/view?usp=sharing",
      tag: "Linux Server · CLI",
    },
  ] as CertificateItem[],
};

export const UI_TEXT = {
  en: {
    nav: {
      overview: "Overview",
      projects: "Projects",
      experience: "Experience",
      stack: "Stack",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      badge: "Fullstack & AI Automation Engineer",
      subtitle:
        "Engineering scalable NestJS & Next.js platforms and production-ready n8n & AI Agent automation.",
      ctaProjects: "Explore Projects",
      ctaContact: "Contact Me",
      trustExp: "4+ Years Exp",
      trustLoc: "HCMC",
      trustCert: "DevOps & Linux LFS101",
    },
    projects: {
      eyebrow: "SELECTED SYSTEMS",
      title: "Featured Projects",
      subtitle:
        "Production systems spanning AI workflow automation, fullstack web platforms, and high-reliability backend APIs.",
      filters: {
        all: "All Systems",
        automation: "AI & Automation",
        fullstack: "Fullstack & Backend",
      },
      viewDetails: "Inspect Architecture",
      modalRole: "Role",
      modalPeriod: "Timeline",
      modalHighlights: "Key Contributions & Architecture",
      modalStack: "Technology Stack",
      viewSource: "Source Code",
      liveDemo: "Live Demo",
      close: "Close",
    },
    experience: {
      eyebrow: "CAREER TIMELINE",
      title: "Work Experience",
      subtitle:
        "Hands-on delivery across backend engineering, technical SEO platforms, and practical business automation.",
    },
    stack: {
      eyebrow: "TECHNICAL CAPABILITIES",
      title: "Tech Stack & Credentials",
      subtitle:
        "Structured around maintainable backend architecture, controllable AI workflows, and Linux/Docker operations.",
      educationTitle: "Education",
      certificatesTitle: "Verified Certificates",
      verifyLink: "Verify credential",
    },
    contact: {
      eyebrow: "LET'S COLLABORATE",
      title: "Ready to build reliable systems or automate operations?",
      subtitle:
        "Open to Fullstack Developer, Backend Engineer, and AI Automation / n8n Workflow opportunities.",
      copyEmail: "Copy Email",
      copied: "Email Copied",
      githubBtn: "View GitHub",
      cvHeading: "Download Targeted Resumes",
    },
  },
  vi: {
    nav: {
      overview: "Tổng quan",
      projects: "Dự án",
      experience: "Kinh nghiệm",
      stack: "Công nghệ",
      contact: "Liên hệ",
      downloadCv: "Tải CV",
    },
    hero: {
      badge: "Kỹ sư Fullstack & AI Automation",
      subtitle:
        "Xây dựng nền tảng NestJS & Next.js mở rộng tốt cùng các hệ thống tự động hóa n8n & AI Agent vận hành thực tế.",
      ctaProjects: "Xem Dự án",
      ctaContact: "Liên hệ ngay",
      trustExp: "4+ Năm kinh nghiệm",
      trustLoc: "TP.HCM",
      trustCert: "Chứng chỉ DevOps & Linux LFS101",
    },
    projects: {
      eyebrow: "HỆ THỐNG TIÊU BIỂU",
      title: "Dự án Nổi bật",
      subtitle:
        "Các hệ thống thực tế kết hợp giữa tự động hóa AI/workflow, nền tảng web tối ưu SEO và backend API hiệu năng cao.",
      filters: {
        all: "Tất cả",
        automation: "AI & Automation",
        fullstack: "Fullstack & Backend",
      },
      viewDetails: "Xem kiến trúc",
      modalRole: "Vai trò",
      modalPeriod: "Thời gian",
      modalHighlights: "Đóng góp chính & Kiến trúc",
      modalStack: "Công nghệ sử dụng",
      viewSource: "Mã nguồn",
      liveDemo: "Xem Demo Live",
      close: "Đóng",
    },
    experience: {
      eyebrow: "QUÁ TRÌNH LÀM VIỆC",
      title: "Kinh nghiệm Thực chiến",
      subtitle:
        "Kinh nghiệm triển khai thực tế từ hệ thống backend, nền tảng web/SEO đến các luồng tự động hóa vận hành doanh nghiệp.",
    },
    stack: {
      eyebrow: "NĂNG LỰC KỸ THUẬT",
      title: "Tech Stack & Chứng chỉ",
      subtitle:
        "Tập trung vào kiến trúc backend dễ bảo trì, luồng AI/workflow kiểm soát tốt và vận hành Linux/Docker ổn định.",
      educationTitle: "Học vấn",
      certificatesTitle: "Chứng chỉ Xác thực",
      verifyLink: "Xem chứng chỉ",
    },
    contact: {
      eyebrow: "KẾT NỐI HỢP TÁC",
      title: "Sẵn sàng xây dựng hệ thống hoặc tự động hóa quy trình?",
      subtitle:
        "Sẵn sàng cho các vị trí Fullstack Developer, Backend Engineer và AI Automation / n8n Workflow Developer.",
      copyEmail: "Sao chép Email",
      copied: "Đã sao chép",
      githubBtn: "Xem GitHub",
      cvHeading: "Tải CV theo vị trí",
    },
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-support-agent-rag",
    category: "automation",
    badge: {
      en: "AI Agent & RAG · Open Source",
      vi: "AI Agent & RAG · Mã nguồn mở",
    },
    badgeColor: "indigo",
    title: "AI Customer Support Agent & RAG Knowledge Base",
    summary: {
      en: "Production-grade FastAPI & Next.js support platform combining schema-validated Tool Calling, multi-turn sessions, human handoff, and grounded RAG citations with automated Recall@3 evaluation.",
      vi: "Nền tảng hỗ trợ khách hàng FastAPI & Next.js kết hợp Tool Calling theo schema, hội thoại đa lượt theo session, chuyển nhân viên (human handoff) và RAG trích dẫn nguồn kèm đánh giá Recall@3 tự động.",
    },
    details: {
      en: [
        "Built a hybrid FastAPI backend with schema-validated Tool Calling (order lookup, knowledge search, human escalation), multi-turn SQLite session isolation, and structured request/tool observability logs.",
        "Implemented grounded RAG document ingestion (.md, .txt, .pdf) with streaming 10MB upload guards (HTTP 413), overlapping chunk citations, and strict out-of-scope refusal when evidence is insufficient.",
        "Hardened security with server-issued HMAC-SHA256 signed Bearer principal tokens (anti-spoofing), fail-closed production secret enforcement, and sanitized client error codes.",
        "Verified with 38/38 automated pytest tests (0 warnings), a 15-case regression-gated RAG eval suite (100% Recall@3, Citation Accuracy & Refusal Rate), and multi-stage Docker Compose deployment.",
      ],
      vi: [
        "Xây dựng backend FastAPI tích hợp Tool Calling có Pydantic schema (tra cứu đơn hàng, tìm tài liệu, chuyển nhân viên), quản lý hội thoại đa lượt trên SQLite và structured logging theo từng request/session.",
        "Triển khai pipeline RAG upload tài liệu (.md, .txt, .pdf) với cơ chế đọc streaming giới hạn 10MB (HTTP 413), trích dẫn đoạn nguồn chính xác và từ chối trả lời khi thiếu bằng chứng.",
        "Tăng cường bảo mật với Server-issued HMAC-SHA256 Signed Bearer Token chống giả mạo danh tính, kiểm tra secret chặt (fail-closed) và ẩn chi tiết lỗi nội bộ khỏi response.",
        "Kiểm chứng độc lập đạt 38/38 pytest pass (0 warnings), bộ đánh giá RAG 15 ca đạt 100% Recall@3, Citation Accuracy & Refusal Rate cùng Docker Compose hoàn chỉnh.",
      ],
    },
    tech: ["Python", "FastAPI", "Next.js", "RAG", "SQLite", "Ollama", "HMAC Auth", "Docker", "pytest"],
    metric: {
      en: "44/44 Pytest · Recall@3 100% · Live X-Ray Demo",
      vi: "44/44 Pytest · Recall@3 100% · Live X-Ray Demo",
    },
    period: "12/2026 · Featured Case Study",
    role: {
      en: "Fullstack & Applied AI Engineer",
      vi: "Kỹ sư Fullstack & Applied AI",
    },
    repoUrl: "https://github.com/Thanh410/ai-support-agent-rag",
    demoUrl: "https://ai-support-agent-rag.vercel.app",
    benchmarks: [
      { label: "Pytest", value: "44/44 PASS" },
      { label: "Recall@3", value: "100%" },
      { label: "Citation", value: "100%" },
      { label: "Refusal", value: "100%" },
    ],
  },
  {
    id: "box-genfarmer-maxcase",
    category: "automation",
    badge: {
      en: "AI & n8n Automation",
      vi: "AI & n8n Automation",
    },
    badgeColor: "blue",
    title: "Box Genfarmer & Maxcase System",
    summary: {
      en: "Production n8n & Apps Script automation systems for standardized content/data generation, task processing, and operational tracking.",
      vi: "Hệ thống tự động hóa bằng n8n & Apps Script giúp chuẩn hóa luồng xử lý nội dung/dữ liệu, tác vụ và theo dõi vận hành.",
    },
    details: {
      en: [
        "Developed Box Genfarmer to generate, organize, and process content/data workflows with standardized execution steps.",
        "Built Maxcase System for workflow automation, structured data handling, task processing, and real-time operational tracking.",
        "Integrated Google Sheets, REST APIs, webhooks, Supabase/PostgreSQL, and Telegram/Zalo notifications.",
        "Engineered validation checkpoints, structured logs, manual review steps, and error handling for reliable daily operations.",
      ],
      vi: [
        "Phát triển Box Genfarmer giúp tự động sinh, sắp xếp và xử lý luồng nội dung/dữ liệu theo quy trình chuẩn hóa.",
        "Xây dựng Maxcase System hỗ trợ tự động hóa workflow, xử lý dữ liệu, quản lý tác vụ và theo dõi vận hành.",
        "Tích hợp liền mạch Google Sheets, REST API, webhooks, Supabase/PostgreSQL và thông báo qua Telegram/Zalo.",
        "Thiết kế bước kiểm tra dữ liệu (validation), logging, điểm duyệt thủ công và xử lý lỗi giúp hệ thống dễ bảo trì.",
      ],
    },
    tech: ["n8n", "Google Apps Script", "Supabase", "PostgreSQL", "Docker", "Webhooks"],
    metric: {
      en: "Active · Standardized Workflows",
      vi: "Đang vận hành · Quy trình chuẩn hóa",
    },
    period: "12/2025 – Present",
    role: {
      en: "Automation Engineer",
      vi: "Kỹ sư Automation",
    },
  },
  {
    id: "ai-agent-marketing",
    category: "automation",
    badge: {
      en: "AI Agents & LLM",
      vi: "AI Agents & LLM",
    },
    badgeColor: "indigo",
    title: "AI Agent Suite for Marketing Ops",
    summary: {
      en: "AI-assisted automation flows using LLMs, RAG, VectorDB, and data crawling pipelines for content research and internal reporting.",
      vi: "Bộ luồng tự động hóa ứng dụng LLM, RAG, VectorDB và pipeline thu thập dữ liệu hỗ trợ nghiên cứu nội dung & báo cáo marketing.",
    },
    details: {
      en: [
        "Created AI-assisted automation flows combining LLM APIs, RAG, VectorDB, and LangChain while keeping logic controllable.",
        "Built data crawling and processing pipelines supporting content research, campaign operations, and automated reporting.",
        "Connected output pipelines to Google Sheets, internal databases, and Telegram/Zalo alert channels.",
        "Documented full input/output schemas, workflow logic, and handover runbooks for non-technical team operations.",
      ],
      vi: [
        "Xây dựng luồng AI Agent kết hợp LLM APIs, RAG, VectorDB và LangChain với logic đơn giản, dễ kiểm soát.",
        "Thiết kế pipeline crawl và làm sạch dữ liệu phục vụ nghiên cứu nội dung, vận hành chiến dịch và báo cáo tự động.",
        "Kết nối dữ liệu đầu ra trực tiếp về Google Sheets, cơ sở dữ liệu nội bộ và kênh cảnh báo Telegram/Zalo.",
        "Chuẩn hóa tài liệu luồng xử lý, cấu trúc input/output và hướng dẫn vận hành để bàn giao cho đội ngũ.",
      ],
    },
    tech: ["LLM APIs", "RAG", "VectorDB", "LangChain", "FFmpeg", "Telegram/Zalo"],
    metric: {
      en: "Multi-step AI Orchestration",
      vi: "Điều phối AI đa bước",
    },
    period: "12/2025 – Present",
    role: {
      en: "AI Workflow Developer",
      vi: "Phát triển AI Workflow",
    },
  },
  {
    id: "sao-han-hospital",
    category: "fullstack",
    badge: {
      en: "Enterprise Fullstack & SEO",
      vi: "Fullstack & Technical SEO",
    },
    badgeColor: "blue",
    title: "Sao Han Hospital Web & SEO Platform",
    summary: {
      en: "Component-based Next.js & Prisma web platform with Core Web Vitals optimization, GA4/GSC analytics, and technical SEO architecture.",
      vi: "Nền tảng web Next.js & Prisma theo kiến trúc component, tối ưu Core Web Vitals, GA4/GSC và cấu trúc Technical SEO toàn diện.",
    },
    details: {
      en: [
        "Built UI and internal-facing web systems using Next.js (App/Pages Router), React, TypeScript, Node.js, and Prisma.",
        "Optimized Core Web Vitals (LCP, INP, CLS) via image/font optimization, hydration strategies, and caching.",
        "Implemented full technical SEO: canonicals, hreflang, sitemap.xml, robots.txt, 301/302 redirects, and JSON-LD Schema.",
        "Managed VPS, hosting, domain routing, GA4 & Google Search Console monitoring to eliminate vendor dependency.",
      ],
      vi: [
        "Xây dựng hệ thống web nội bộ, landing page và trang dịch vụ bằng Next.js (App/Pages Router), React, Node.js và Prisma.",
        "Tối ưu Core Web Vitals (LCP, INP, CLS) qua tối ưu ảnh/font, chiến lược hydration và cấu hình caching.",
        "Triển khai Technical SEO chuẩn: metadata, canonical, hreflang, sitemap.xml, redirects 301/302 và Schema Structured Data.",
        "Trực tiếp quản trị VPS, hosting, domain, GA4 và Google Search Console giúp giảm phụ thuộc đối tác ngoài.",
      ],
    },
    tech: ["Next.js", "React", "Node.js", "Prisma", "WordPress", "GA4 & GSC"],
    metric: {
      en: "Core Web Vitals & SEO Tuned",
      vi: "Tối ưu Core Web Vitals & SEO",
    },
    period: "10/2025 – Present",
    role: {
      en: "Fullstack Developer",
      vi: "Fullstack Developer",
    },
  },
  {
    id: "trixgo-cms",
    category: "fullstack",
    badge: {
      en: "Backend Architecture",
      vi: "Kiến trúc Backend",
    },
    badgeColor: "slate",
    title: "Trixgo Scalable Backend & Article CMS",
    summary: {
      en: "Modular NestJS RESTful APIs with MongoDB compound/text indexing, Redis caching/session management, and Docker/NGINX deployment.",
      vi: "Hệ thống RESTful API kiến trúc modular với NestJS, tối ưu index MongoDB, Redis caching và triển khai Docker/NGINX ổn định.",
    },
    details: {
      en: [
        "Designed modular NestJS RESTful APIs with strict controller, service, and repository separation for long-term maintainability.",
        "Built full article management modules covering CRUD, search, filtering, pagination, and strict data validation.",
        "Optimized MongoDB query speed using compound indexes and text indexes; integrated Redis for caching and token/session state.",
        "Containerized environments with Docker Compose and deployed production services behind NGINX with AWS S3 storage.",
      ],
      vi: [
        "Thiết kế RESTful API bằng NestJS theo kiến trúc modular, tách bạch Controller – Service – Repository dễ mở rộng.",
        "Phát triển module quản lý bài viết đầy đủ CRUD, tìm kiếm, lọc, phân trang và kiểm định dữ liệu.",
        "Tối ưu truy vấn MongoDB bằng compound/text index; tích hợp Redis cho caching và quản lý session/token.",
        "Chuẩn hóa môi trường bằng Docker Compose và triển khai production với Docker, NGINX và AWS S3.",
      ],
    },
    tech: ["NestJS", "Next.js", "MongoDB", "Redis", "Docker", "NGINX", "AWS S3"],
    metric: {
      en: "2+ Years Production Stability",
      vi: "Hơn 2 năm vận hành ổn định",
    },
    period: "08/2023 – 08/2025",
    role: {
      en: "Fullstack Developer",
      vi: "Fullstack Developer",
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "freelance-ai",
    period: "12/2025 – Present",
    role: {
      en: "Freelance AI Agent & Automation Workflow",
      vi: "Freelance AI Agent & Automation Workflow",
    },
    company: "Independent / Remote Part-time",
    location: {
      en: "Remote",
      vi: "Làm việc từ xa",
    },
    tech: [
      "n8n",
      "Google Apps Script",
      "Supabase",
      "PostgreSQL",
      "VectorDB",
      "LLM APIs",
      "Docker",
    ],
    highlights: {
      en: [
        "Built production n8n and Google Apps Script workflows (Box Genfarmer, Maxcase System) reducing repetitive manual operations.",
        "Integrated Google Sheets, webhooks, databases, and Telegram/Zalo notifications with validation checkpoints and error logging.",
        "Implemented AI-assisted RAG & LangChain flows and documented operational runbooks for seamless team handover.",
      ],
      vi: [
        "Triển khai các hệ thống tự động hóa bằng n8n và Google Apps Script (Box Genfarmer, Maxcase System) giúp giảm thao tác thủ công lặp lại.",
        "Tích hợp Google Sheets, webhooks, cơ sở dữ liệu và Telegram/Zalo kèm kiểm tra lỗi, logging và điểm duyệt rõ ràng.",
        "Xây dựng luồng AI RAG/LangChain thực dụng, dễ kiểm soát và viết tài liệu bàn giao vận hành chi tiết.",
      ],
    },
  },
  {
    id: "sao-han",
    period: "10/2025 – Present",
    role: {
      en: "Fullstack Developer",
      vi: "Fullstack Developer",
    },
    company: "Sao Han Aesthetic Hospital",
    location: {
      en: "Ho Chi Minh City",
      vi: "TP. Hồ Chí Minh",
    },
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "Prisma",
      "WordPress",
      "VPS",
      "GA4",
      "GSC",
    ],
    highlights: {
      en: [
        "Built component-based Next.js/React web systems, service pages, and landing pages supporting hospital & marketing operations.",
        "Optimized Core Web Vitals (LCP, INP, CLS), caching, and full technical SEO (Schema, sitemap, redirects, canonicals).",
        "Managed VPS, hosting, domain configuration, and analytics reporting directly to ensure reliable daily operations.",
      ],
      vi: [
        "Phát triển hệ thống web, trang dịch vụ và landing page theo kiến trúc component bằng Next.js/React, Node.js và Prisma.",
        "Tối ưu Core Web Vitals (LCP, INP, CLS), tốc độ tải trang và toàn bộ Technical SEO (Schema, sitemap, redirects, canonical).",
        "Trực tiếp quản trị VPS, hosting, domain và hệ thống đo lường GA4/GSC đảm bảo vận hành hàng ngày ổn định.",
      ],
    },
  },
  {
    id: "trixgo",
    period: "08/2023 – 08/2025",
    role: {
      en: "Fullstack Developer",
      vi: "Fullstack Developer",
    },
    company: "Trixgo Joint Stock Company",
    location: {
      en: "Ho Chi Minh City",
      vi: "TP. Hồ Chí Minh",
    },
    tech: [
      "NestJS",
      "Next.js",
      "React",
      "MongoDB",
      "Redis",
      "Docker",
      "NGINX",
      "AWS S3",
    ],
    highlights: {
      en: [
        "Architected modular NestJS RESTful APIs (controller/service/repository) and responsive Next.js/React frontend features.",
        "Improved search and retrieval latency using MongoDB compound/text indexes and Redis caching/session management.",
        "Standardized local and production deployments using Docker Compose, NGINX, and AWS S3 cloud storage.",
      ],
      vi: [
        "Thiết kế và triển khai RESTful API bằng NestJS theo mô hình controller/service/repository kết hợp frontend Next.js/React.",
        "Tăng tốc truy vấn bằng compound/text index trên MongoDB và tích hợp Redis cho caching và quản lý session/token.",
        "Triển khai và duy trì hệ thống production ổn định với Docker Compose, NGINX và lưu trữ AWS S3.",
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "automation",
    title: {
      en: "Automation & Workflow",
      vi: "Tự động hóa & Workflow",
    },
    items: [
      "n8n",
      "Google Apps Script",
      "Google Sheets Automation",
      "Webhooks",
      "Scheduled Jobs",
      "Error Handling & Logging",
    ],
  },
  {
    id: "ai-data",
    title: {
      en: "AI & Data Automation",
      vi: "AI & Xử lý Dữ liệu",
    },
    items: [
      "LLM APIs",
      "AI Agent Workflows",
      "RAG",
      "VectorDB",
      "LangChain",
      "Data Crawling & Mapping",
    ],
  },
  {
    id: "backend",
    title: {
      en: "Backend & API",
      vi: "Backend & API",
    },
    items: [
      "Node.js",
      "NestJS",
      "Python / FastAPI",
      "ExpressJS",
      "ASP.NET Core (C#)",
      "RESTful APIs & HMAC/JWT Auth",
    ],
  },
  {
    id: "frontend-seo",
    title: {
      en: "Frontend & Technical SEO",
      vi: "Frontend & Technical SEO",
    },
    items: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Core Web Vitals",
      "GA4 & Search Console",
    ],
  },
  {
    id: "databases",
    title: {
      en: "Databases & Caching",
      vi: "Cơ sở dữ liệu & Caching",
    },
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "MSSQL",
      "Prisma / TypeORM",
    ],
  },
  {
    id: "devops",
    title: {
      en: "DevOps & Infrastructure",
      vi: "DevOps & Hạ tầng",
    },
    items: [
      "Docker & Compose",
      "NGINX / Apache",
      "Linux Server & CLI",
      "GitLab CI/CD & Jenkins",
      "Cloudflare & CDN",
      "AWS S3 & VPS",
    ],
  },
];
