export type Locale = "en" | "vi";

export type ProjectCategory = "all" | "automation" | "enterprise" | "fullstack";

export interface ArchitectureStep {
  layer: string;
  nodes: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: {
    en: string;
    vi: string;
  };
  title: {
    en: string;
    vi: string;
  };
  caption: {
    en: string;
    vi: string;
  };
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  access: "public" | "private";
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
  problem: {
    en: string;
    vi: string;
  };
  architecture: ArchitectureStep[];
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
  screenshots?: ProjectScreenshot[];
}

export interface EngineeringPillar {
  id: string;
  code: string;
  title: {
    en: string;
    vi: string;
  };
  description: {
    en: string;
    vi: string;
  };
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
      projects: "Case Studies",
      approach: "How I Build",
      experience: "Experience",
      stack: "Stack",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      badge: "Fullstack & AI Automation Engineer",
      subtitle:
        "Engineering scalable NestJS & Next.js enterprise platforms alongside production-ready AI Agents, RAG pipelines, and n8n automation.",
      ctaProjects: "Explore Case Studies",
      ctaContact: "Contact Me",
      trustExp: "4+ Years Exp",
      trustLoc: "Ho Chi Minh City (Remote-ready)",
      trustCert: "DevOps & Linux LFS101",
    },
    projects: {
      eyebrow: "SELECTED CASE STUDIES",
      title: "Systems & Active Engineering Work",
      subtitle:
        "Real-world systems spanning Applied AI & RAG, multi-tenant enterprise backends (CRM, HIS, ERP), and high-speed SEO automation. Click any card to inspect its problem statement and architecture.",
      filters: {
        all: "All Systems",
        automation: "AI & Automation",
        enterprise: "Enterprise (HIS / CRM / ERP)",
        fullstack: "Fullstack & SEO",
      },
      accessPublic: "Public · Live Demo",
      accessPrivate: "Private · Architecture Showcase",
      viewDetails: "Case Study",
      modalRole: "Role",
      modalPeriod: "Timeline",
      modalAccess: "Visibility",
      modalScreenshots: "Live Interface Screenshots",
      expandScreenshot: "Expand",
      closeLightbox: "Close preview",
      modalProblem: "01 · Business Problem & Context",
      modalArchitecture: "02 · System Architecture Blueprint",
      modalHighlights: "03 · Key Engineering Decisions & Contributions",
      modalStack: "04 · Technology Stack",
      viewSource: "Source Code",
      liveDemo: "Live Demo",
      close: "Close",
    },
    approach: {
      eyebrow: "ENGINEERING WORKFLOW",
      title: "How I Engineer & Ship",
      subtitle:
        "Built for international and local engineering teams that care about security boundaries, testability, and clean handover.",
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
      title: "Looking for a Fullstack, Backend, or AI Automation Engineer?",
      subtitle:
        "Available for full-time roles (Vietnam & Remote International) and focused system architecture / automation engagements.",
      copyEmail: "Copy Email",
      copied: "Email Copied",
      githubBtn: "View GitHub",
      cvHeading: "Download Targeted Resumes",
    },
  },
  vi: {
    nav: {
      overview: "Tổng quan",
      projects: "Case Study",
      approach: "Cách làm việc",
      experience: "Kinh nghiệm",
      stack: "Công nghệ",
      contact: "Liên hệ",
      downloadCv: "Tải CV",
    },
    hero: {
      badge: "Kỹ sư Fullstack & AI Automation",
      subtitle:
        "Thiết kế hệ thống doanh nghiệp NestJS & Next.js mở rộng tốt, kết hợp AI Agent, RAG trích dẫn nguồn và tự động hóa vận hành n8n.",
      ctaProjects: "Xem Case Study",
      ctaContact: "Liên hệ ngay",
      trustExp: "4+ Năm kinh nghiệm",
      trustLoc: "TP.HCM (Sẵn sàng Remote)",
      trustCert: "Chứng chỉ DevOps & Linux LFS101",
    },
    projects: {
      eyebrow: "CASE STUDY TIÊU BIỂU",
      title: "Hệ thống Thực chiến & Dự án Đang xây dựng",
      subtitle:
        "Các hệ thống thực tế từ Applied AI & RAG, nền tảng doanh nghiệp đa tenant (CRM, HIS, ERP) đến tự động hóa SEO đa site. Bấm vào từng thẻ để xem bài toán và sơ đồ kiến trúc.",
      filters: {
        all: "Tất cả",
        automation: "AI & Automation",
        enterprise: "Hệ thống Doanh nghiệp (HIS / CRM / ERP)",
        fullstack: "Fullstack & SEO",
      },
      accessPublic: "Công khai · Có Live Demo",
      accessPrivate: "Nội bộ · Trình bày Kiến trúc",
      viewDetails: "Xem Case Study",
      modalRole: "Vai trò",
      modalPeriod: "Thời gian",
      modalAccess: "Phạm vi",
      modalScreenshots: "Ảnh chụp Giao diện Thực tế",
      expandScreenshot: "Phóng to",
      closeLightbox: "Đóng xem ảnh",
      modalProblem: "01 · Bài toán & Bối cảnh Nghiệp vụ",
      modalArchitecture: "02 · Sơ đồ Kiến trúc Hệ thống",
      modalHighlights: "03 · Quyết định Kỹ thuật & Đóng góp Chính",
      modalStack: "04 · Công nghệ Sử dụng",
      viewSource: "Mã nguồn",
      liveDemo: "Xem Demo Live",
      close: "Đóng",
    },
    approach: {
      eyebrow: "QUY TRÌNH KỸ THUẬT",
      title: "Cách tôi Thiết kế & Triển khai",
      subtitle:
        "Phù hợp với đội ngũ kỹ thuật tại Việt Nam và quốc tế đề cao bảo mật phân quyền, kiểm thử tự động và khả năng bàn giao sạch.",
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
      title: "Bạn đang tìm Kỹ sư Fullstack, Backend hoặc AI Automation?",
      subtitle:
        "Sẵn sàng cho các vị trí toàn thời gian (tại Việt Nam & Remote Quốc tế) cũng như các dự án kiến trúc hệ thống và tự động hóa.",
      copyEmail: "Sao chép Email",
      copied: "Đã sao chép",
      githubBtn: "Xem GitHub",
      cvHeading: "Tải CV theo vị trí",
    },
  },
} as const;

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "spec-driven",
    code: "01",
    title: {
      en: "Architecture & Spec-Driven",
      vi: "Kiến trúc & Đặc tả Rõ ràng",
    },
    description: {
      en: "Define domain boundaries, API contracts, and database schemas before coding so features scale cleanly without tangled tech debt.",
      vi: "Chốt ranh giới nghiệp vụ, hợp đồng API và lược đồ DB trước khi code để hệ thống mở rộng sạch, tránh nợ kỹ thuật.",
    },
  },
  {
    id: "security-rbac",
    code: "02",
    title: {
      en: "Security & Tenant Isolation",
      vi: "Bảo mật & Phân quyền Chặt chẽ",
    },
    description: {
      en: "Enforce server-issued tokens, RBAC permission matrices, tenant isolation, bounded uploads, and sanitized client errors by default.",
      vi: "Áp dụng token ký từ server, phân quyền RBAC, cô lập dữ liệu đa tenant, giới hạn upload streaming và ẩn lỗi nội bộ ngay từ đầu.",
    },
  },
  {
    id: "quality-gates",
    code: "03",
    title: {
      en: "Automated Tests & Eval Gates",
      vi: "Kiểm thử Tự động & Cổng Đánh giá",
    },
    description: {
      en: "Ship with unit/integration tests, RAG regression thresholds (Recall@k, citation checks), and independent code review before merge.",
      vi: "Bàn giao kèm unit/integration tests, ngưỡng regression cho RAG (Recall@k, citation) và review bảo mật độc lập trước khi merge.",
    },
  },
  {
    id: "docker-ops",
    code: "04",
    title: {
      en: "Dockerized & Observable Ops",
      vi: "Đóng gói Docker & Quan sát Hệ thống",
    },
    description: {
      en: "Reproducible Docker Compose stacks, structured request/tool logging, health checks, and Core Web Vitals monitoring in production.",
      vi: "Chuẩn hóa môi trường bằng Docker Compose, structured logging theo request/tool, health check và giám sát Core Web Vitals thực tế.",
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-support-agent-rag",
    category: "automation",
    access: "public",
    badge: {
      en: "AI Support Copilot · Open Source",
      vi: "AI Support Copilot · Mã nguồn mở",
    },
    badgeColor: "indigo",
    title: "AI Support & Operations Copilot",
    summary: {
      en: "Minimalist SaaS Support Copilot built with FastAPI & Next.js featuring a 3-tab workspace (Chat with Business View / Engineer X-Ray, Human-in-the-Loop Inbox, Eval & Docs Observatory), 1-click multi-industry switching (E-Commerce, Healthcare Clinic, B2B SaaS), and a live Website Widget preview.",
      vi: "Nền tảng Minimalist SaaS Support Copilot bằng FastAPI & Next.js với không gian làm việc 3 tab (Chat có Business View / Engineer X-Ray, Inbox duyệt Human-in-the-Loop, Eval & Docs Observatory), chuyển đổi nhanh 3 ngành hàng (E-Commerce, Healthcare Clinic, B2B SaaS) và Website Widget nhúng thực tế.",
    },
    problem: {
      en: "Generic LLM chatbots hallucinate policies, leak cross-tenant documents, and lack safe workflows for human agents to review escalations or catch prompt regressions. Operations teams need a calm business-facing copilot backed by verifiable RAG citations, HITL approval queues, and live cost/quality gates.",
      vi: "Chatbot LLM thông thường dễ bịa đặt chính sách, rò rỉ tài liệu giữa các phiên và thiếu quy trình cho nhân viên duyệt phản hồi hay chặn suy giảm chất lượng prompt. Đội ngũ vận hành cần một copilot gọn nhẹ cho nghiệp vụ, đi kèm trích dẫn RAG kiểm chứng được, hàng đợi duyệt Human-in-the-Loop và cổng kiểm soát chi phí/chất lượng.",
    },
    architecture: [
      {
        layer: "3-Tab SaaS UI & Widget",
        nodes: [
          "Chat (Business / X-Ray + 3-Step)",
          "Inbox (HITL AI Draft & Approve)",
          "Eval & Docs + Website Widget",
        ],
      },
      {
        layer: "FastAPI Security & Agent",
        nodes: [
          "HMAC-SHA256 Auth (owner_id)",
          "3-Industry Context Switcher",
          "Pydantic Tools & HITL Queue",
        ],
      },
      {
        layer: "RAG, Eval & Providers",
        nodes: [
          "Scoped Upload (.txt/.md/.pdf)",
          "Prompt v1 vs v2 & Eval Gate",
          "SQLite · Mock / Ollama / Cloud",
        ],
      },
    ],
    details: {
      en: [
        "Built a 3-Tab Minimalist SaaS UI (bilingual EN/VI): Chat with a 3-step guided flow plus a calm Business View default and toggleable Engineer X-Ray trace (HMAC Auth, Tool JSON, RAG similarity); Inbox for Human-in-the-Loop review of editable AI Draft Replies with atomic Approve & Send / Resolve; and Eval & Docs for Prompt v1 vs v2 benchmarks, Latency/Token/Cost Observatory, Regression Gate simulation, and real .txt/.md/.pdf uploads scoped by owner_id.",
        "Added a 1-Click Multi-Industry Switcher (E-Commerce · Healthcare Clinic · B2B SaaS) switching domain records and policies live, plus an embeddable Website Widget Preview chat bubble calling the same authenticated session API.",
        "Hardened security with server-issued HMAC-SHA256 Bearer tokens, strict principal-scoped owner_id isolation across documents/sessions/handoffs, streaming 2MB upload limits (HTTP 413), and atomic HTTP 409 concurrency guards on HITL approvals.",
        "Verified with 62/62 automated pytest tests (0 warnings) and a 15-case regression-gated RAG eval suite achieving 100% Recall@3, 100% Citation Accuracy, and 100% Out-of-Scope Refusal ($0.0911/1K chats GPT-4o-mini reference · $0.00 on Local Ollama).",
      ],
      vi: [
        "Thiết kế giao diện Minimalist SaaS 3 tab (song ngữ EN/VI): Chat tích hợp gợi ý quy trình 3 bước, mặc định chế độ Business View gọn nhẹ và nút bật Engineer X-Ray soi HMAC Auth, Tool JSON, điểm RAG Similarity; Inbox hỗ trợ Human-in-the-Loop duyệt AI Draft Reply với nút Approve & Send / Resolve; và Eval & Docs so sánh Prompt v1 vs v2, đo Latency/Token/Cost Observatory, mô phỏng Regression Gate và upload thật file .txt/.md/.pdf cô lập theo owner_id.",
        "Tích hợp Multi-Industry Switcher (1-Click) chuyển đổi nhanh 3 ngành hàng (E-Commerce · Healthcare Clinic · B2B SaaS) cùng Website Widget Preview dạng bong bóng chat nhúng website thực tế dùng chung session API đã xác thực.",
        "Tăng cường bảo mật bằng HMAC-SHA256 Signed Bearer Token cấp từ server, cô lập dữ liệu nghiêm ngặt theo owner_id trên tài liệu/phiên chat/ticket handoff, giới hạn upload streaming 2MB (HTTP 413) và bảo vệ chống duyệt trùng HITL bằng cơ chế atomic (HTTP 409).",
        "Kiểm chứng độc lập đạt 62/62 pytest tests (0 warnings) và bộ đánh giá RAG 15 ca đạt 100% Recall@3, 100% Citation Accuracy và 100% Refusal Rate ($0.0911/1K chat tham chiếu GPT-4o-mini · $0.00 khi chạy Ollama local).",
      ],
    },
    tech: [
      "Python",
      "FastAPI",
      "Next.js 16",
      "RAG",
      "HITL Inbox",
      "Eval Gate",
      "SQLite",
      "Ollama",
      "HMAC Auth",
      "pytest",
    ],
    metric: {
      en: "62/62 Pytest · Recall@3 100% · Live Copilot Demo",
      vi: "62/62 Pytest · Recall@3 100% · Live Copilot Demo",
    },
    period: "12/2026 · Featured Case Study",
    role: {
      en: "Fullstack & Applied AI Engineer",
      vi: "Kỹ sư Fullstack & Applied AI",
    },
    repoUrl: "https://github.com/Thanh410/ai-support-agent-rag",
    demoUrl: "https://ai-support-agent-rag.vercel.app",
    benchmarks: [
      { label: "Pytest", value: "62/62 PASS" },
      { label: "Recall@3", value: "100%" },
      { label: "Citation", value: "100%" },
      { label: "Refusal", value: "100%" },
    ],
    screenshots: [
      {
        src: "/images/projects/ai-support-copilot/chat-minimal.png",
        alt: {
          en: "Support Copilot Chat workspace with 3-step guided flow, grounded RAG citations, industry switcher, and X-Ray / Widget toggles",
          vi: "Giao diện tab Chat của Support Copilot với gợi ý quy trình 3 bước, trích dẫn RAG có nguồn, chuyển ngành hàng và nút bật X-Ray / Widget",
        },
        title: {
          en: "01 · Chat (Business View & X-Ray)",
          vi: "01 · Chat (Business View & X-Ray)",
        },
        caption: {
          en: "Minimalist light-mode Chat tab featuring the 1-click Multi-Industry Switcher (E-Commerce · Healthcare Clinic · B2B SaaS), 3-step guided flow, verifiable policy citations, toggleable Engineer X-Ray trace, and floating Website Widget preview.",
          vi: "Tab Chat giao diện tối giản tích hợp chuyển đổi 1-Click 3 ngành hàng (E-Commerce · Healthcare Clinic · B2B SaaS), gợi ý quy trình 3 bước, trích dẫn chính sách kiểm chứng được, nút bật Engineer X-Ray và bong bóng Website Widget.",
        },
      },
      {
        src: "/images/projects/ai-support-copilot/support-inbox.png",
        alt: {
          en: "Support Inbox Human-in-the-Loop queue showing escalated conversation, editable AI Draft Reply, and Approve & Send controls",
          vi: "Tab Support Inbox (Human-in-the-Loop) hiển thị hội thoại chuyển nhân viên, bản nháp AI Draft Reply và nút Approve & Send",
        },
        title: {
          en: "02 · Support Inbox (HITL Queue)",
          vi: "02 · Support Inbox (Duyệt HITL)",
        },
        caption: {
          en: "Escalated conversations auto-generate an editable AI Draft Reply grounded in cited policies. Human agents review the full context and click Approve & Send to push a specialist reply straight into the live chat, or Resolve.",
          vi: "Hội thoại chuyển nhân viên tự động sinh bản nháp AI Draft Reply bám sát tài liệu trích dẫn. Chuyên viên kiểm tra toàn bộ ngữ cảnh rồi bấm Approve & Send để đẩy phản hồi vào chat hoặc Resolve.",
        },
      },
      {
        src: "/images/projects/ai-support-copilot/eval-and-docs.png",
        alt: {
          en: "Eval & Docs tab displaying Prompt v1 vs v2 comparison, cost observatory, Simulate Bad Prompt gate, and drag-and-drop Knowledge Base upload",
          vi: "Tab Eval & Docs hiển thị bảng so sánh Prompt v1 vs v2, chi phí/độ trễ, mô phỏng chặn Regression Gate và khung upload Knowledge Base",
        },
        title: {
          en: "03 · Eval & Docs Observatory",
          vi: "03 · Eval & Docs Observatory",
        },
        caption: {
          en: "Side-by-side Prompt v1 vs v2 latency & cost per 1K chats, 1-click Simulate Bad Prompt regression gate blocker, and real drag-and-drop .txt/.md/.pdf Knowledge Base upload isolated by owner_id.",
          vi: "So sánh trực tiếp Prompt v1 vs v2 theo độ trễ và chi phí mỗi 1K chat, nút mô phỏng chặn Regression Gate 1-click và khu vực tải lên thật file .txt/.md/.pdf cô lập theo owner_id.",
        },
      },
    ],
  },
  {
    id: "multi-tenant-sme-crm",
    category: "enterprise",
    access: "private",
    badge: {
      en: "Enterprise CRM · Active Build",
      vi: "CRM Doanh nghiệp · Đang phát triển",
    },
    badgeColor: "blue",
    title: "Multi-Tenant Omnichannel SME CRM",
    summary: {
      en: "Production-grade monorepo CRM for Vietnamese SMEs integrating Zalo OA & Facebook Messenger, strict tenant isolation, RBAC permission guards, BullMQ background jobs, and audit trails.",
      vi: "Hệ thống CRM monorepo cho doanh nghiệp SME Việt Nam tích hợp Zalo OA & Facebook Messenger, cô lập dữ liệu đa tenant, phân quyền RBAC, hàng đợi BullMQ và audit log đầy đủ.",
    },
    problem: {
      en: "Growing SME sales teams juggle fragmented leads across Zalo OA and Facebook Messenger while risking cross-tenant data exposure during exports, reporting, and role changes.",
      vi: "Đội sales doanh nghiệp vừa và nhỏ thường quản lý lead rời rạc giữa Zalo OA và Facebook Messenger, đồng thời đối mặt rủi ro lộ dữ liệu chéo giữa các tenant khi xuất báo cáo hoặc phân quyền.",
    },
    architecture: [
      {
        layer: "Omnichannel & Web App",
        nodes: ["Next.js App Router", "TanStack Query + Zustand", "Zalo OA & FB Messenger"],
      },
      {
        layer: "Modular NestJS API",
        nodes: ["JWT 15m + Refresh Rotation", "Tenant-Scoped RBAC Guards", "Audit Log & Export Controls"],
      },
      {
        layer: "Data & Async Workers",
        nodes: ["PostgreSQL 16 + Prisma 5", "Redis 7 + BullMQ", "pnpm + Turborepo"],
      },
    ],
    details: {
      en: [
        "Architected a pnpm/Turborepo monorepo combining NestJS 10, Prisma 5, PostgreSQL 16, Redis 7/BullMQ, and Next.js App Router with strict TypeScript & Zod validation.",
        "Implemented JWT authentication with 15-minute access tokens, 7-day refresh rotation, fine-grained RBAC, and tenant-scoped artifact export isolation.",
        "Engineered omnichannel messaging connectors for Zalo OA and Facebook Messenger with queued background processing and full audit logging.",
      ],
      vi: [
        "Thiết kế monorepo pnpm/Turborepo kết hợp NestJS 10, Prisma 5, PostgreSQL 16, Redis 7/BullMQ và Next.js App Router với chuẩn hóa dữ liệu bằng TypeScript & Zod.",
        "Xây dựng xác thực JWT (access token 15 phút + refresh rotation 7 ngày), phân quyền RBAC chi tiết và khóa cô lập tenant khi xuất tệp/báo cáo.",
        "Tích hợp kênh hội thoại Zalo OA và Facebook Messenger qua hàng đợi xử lý nền BullMQ kèm hệ thống audit log minh bạch.",
      ],
    },
    tech: ["NestJS 10", "Next.js", "PostgreSQL 16", "Prisma 5", "Redis 7", "BullMQ", "Zalo OA", "Turborepo"],
    metric: {
      en: "Multi-Tenant RBAC · Omnichannel Queue",
      vi: "Đa Tenant RBAC · Hàng đợi Đa kênh",
    },
    period: "2026 · Active System",
    role: {
      en: "Lead Fullstack & Backend Engineer",
      vi: "Kỹ sư Fullstack & Backend chính",
    },
  },
  {
    id: "his-mvp-healthcare",
    category: "enterprise",
    access: "private",
    badge: {
      en: "Healthcare HIS · Active Build",
      vi: "Hệ thống Bệnh viện HIS · Đang phát triển",
    },
    badgeColor: "slate",
    title: "SME Hospital Information System (HIS MVP)",
    summary: {
      en: "Reproducible monorepo healthcare platform featuring server-managed staff sessions, role/permission IAM, hospital facility hierarchy, service catalog, and modular clinical workflow foundations.",
      vi: "Nền tảng quản lý bệnh viện SME dạng monorepo với xác thực phiên quản lý từ server, phân quyền nhân sự IAM, cấu trúc khoa phòng, danh mục dịch vụ và nền tảng mở rộng lâm sàng.",
    },
    problem: {
      en: "Healthcare operations require deterministic auditability, strict staff access boundaries across hospital departments, and reproducible deployments before layering clinical modules (eMAR, nursing, billing).",
      vi: "Nghiệp vụ y tế đòi hỏi độ chính xác, khả năng truy vết cao, phân tách quyền truy cập chặt theo từng khoa phòng và môi trường triển khai tái lập được trước khi mở rộng sang các phân hệ lâm sàng.",
    },
    architecture: [
      {
        layer: "Authenticated Web Shell",
        nodes: ["Vietnamese Admin Portal", "Role-Gated Navigation", "Facility & Staff Views"],
      },
      {
        layer: "Modular NestJS Core",
        nodes: ["M00 Foundation & Logging", "M01 Server-Managed IAM", "M02 Facility & Service Catalog"],
      },
      {
        layer: "Reproducible Infra",
        nodes: ["PostgreSQL + Prisma Migrations", "Docker Compose Stack", "Automated CI & PR Gates"],
      },
    ],
    details: {
      en: [
        "Built staged enterprise modules (M00 Foundation, M01 Staff IAM with server-managed sessions & permissions, M02 Facility hierarchy & service catalog).",
        "Enforced strict PR scope hygiene, reproducible Prisma migrations, automated test suites, and single-command Docker Compose startup on Node.js 24 LTS + pnpm 10.",
        "Structured clean domain boundaries ready for M03+ clinical workflows (nursing eMAR, patient records, and billing).",
      ],
      vi: [
        "Xây dựng hệ thống theo lộ trình phân hệ chặt chẽ (M00 Foundation, M01 IAM nhân sự với session quản lý trên server, M02 cấu trúc cơ sở/khoa phòng & danh mục dịch vụ).",
        "Áp dụng quy trình PR scope hygiene, Prisma migrations tái lập được, bộ test tự động và khởi chạy trọn bộ bằng Docker Compose trên Node.js 24 LTS + pnpm 10.",
        "Thiết kế ranh giới domain sạch, sẵn sàng mở rộng sang các phân hệ lâm sàng M03+ (điều dưỡng eMAR, hồ sơ bệnh án, viện phí).",
      ],
    },
    tech: ["NestJS", "Node.js 24", "PostgreSQL", "Prisma", "pnpm", "Docker Compose", "RBAC IAM"],
    metric: {
      en: "Staged Clinical Architecture · CI Verified",
      vi: "Kiến trúc Phân hệ Y tế · Kiểm thử CI",
    },
    period: "2026 · Active System",
    role: {
      en: "Backend & Systems Architect",
      vi: "Kiến trúc sư Backend & Hệ thống",
    },
  },
  {
    id: "seo-command-center",
    category: "fullstack",
    access: "private",
    badge: {
      en: "SEO Automation · Production",
      vi: "Tự động hóa SEO · Vận hành thực tế",
    },
    badgeColor: "blue",
    title: "Multi-Site SEO Command Center",
    summary: {
      en: "Centralized Next.js & Vercel Cron orchestration platform synchronizing WordPress connectors across 14+ websites with scheduled publishing, Notion editorial approval, and technical SEO audits.",
      vi: "Nền tảng điều phối SEO tập trung bằng Next.js & Vercel Cron đồng bộ WordPress Connector trên hơn 14 website, tự động lên lịch xuất bản, quy trình duyệt bài Notion và kiểm soát Technical SEO.",
    },
    problem: {
      en: "Managing technical SEO, medical/editorial approvals, and plugin synchronization manually across 14+ content websites creates version drift, broken redirects, and slow publishing cycles.",
      vi: "Quản trị Technical SEO, quy trình duyệt nội dung y khoa và đồng bộ connector thủ công trên hơn 14 website dễ gây lệch phiên bản, lỗi chuyển hướng và chậm tiến độ xuất bản.",
    },
    architecture: [
      {
        layer: "Editorial & Control Plane",
        nodes: ["Next.js Command Center", "Notion Approval Sync", "Competitor & Pillar Tracker"],
      },
      {
        layer: "Scheduled Automation",
        nodes: ["Vercel Cron + Bearer Guard", "Draft-Only Safety Checks", "Connector Sync Pipeline"],
      },
      {
        layer: "Multi-Site Edge Fleet",
        nodes: ["14+ WordPress Sites", "ESO SEO Connector v2.3.4", "GA4 & Search Console"],
      },
    ],
    details: {
      en: [
        "Built a centralized Next.js orchestration hub with authenticated Vercel Cron jobs (`/api/cron` protected by `CRON_SECRET`) for reliable scheduled publishing.",
        "Standardized and synchronized the custom WordPress SEO connector (`v2.3.4`) across 14+ live websites with pillar content upgrade workflows.",
        "Integrated Notion editorial approval gates and draft-only staging verification to prevent unapproved medical content from publishing.",
      ],
      vi: [
        "Xây dựng trung tâm điều phối Next.js kết hợp Vercel Cron bảo vệ bằng `CRON_SECRET` giúp lên lịch xuất bản và đồng bộ tự động ổn định.",
        "Chuẩn hóa và đồng bộ WordPress SEO Connector (`v2.3.4`) đồng loạt ra 14+ website vận hành thực tế cùng quy trình nâng cấp bài trụ cột.",
        "Tích hợp cổng duyệt nội dung từ Notion và chế độ kiểm thử draft-only trước khi xuất bản nhằm đảm bảo an toàn nội dung chuyên môn.",
      ],
    },
    tech: ["Next.js", "TypeScript", "Vercel Cron", "WordPress REST API", "Notion API", "Technical SEO"],
    metric: {
      en: "14+ Sites Synchronized · v2.3.4 Fleet",
      vi: "Đồng bộ 14+ Website · Hệ thống v2.3.4",
    },
    period: "2026 · Production",
    role: {
      en: "Fullstack & SEO Automation Engineer",
      vi: "Kỹ sư Fullstack & Tự động hóa SEO",
    },
  },
  {
    id: "scrap-management-platform",
    category: "enterprise",
    access: "private",
    badge: {
      en: "ERP & Operations · Active Build",
      vi: "ERP Vận hành · Đang phát triển",
    },
    badgeColor: "slate",
    title: "Scrap Trade & Inventory Operations Platform",
    summary: {
      en: "End-to-end commodity trading workflow system (Deal → Batch → Weighing → Classification → Purchase → Inventory → Sale) backed by NestJS 11 runtime-configurable RBAC and PostgreSQL.",
      vi: "Hệ thống quản lý chuỗi nghiệp vụ thu mua và kinh doanh phế liệu (Thương vụ → Lô hàng → Cân/Phân loại → Thu mua → Kho → Bán hàng) trên nền NestJS 11 RBAC cấu hình runtime và PostgreSQL.",
    },
    problem: {
      en: "Scrap and commodity trading businesses struggle with manual weighing sheets, complex commission/payment tracking, and rigid permission systems that cannot adapt to changing branch roles.",
      vi: "Doanh nghiệp thu mua phế liệu thường bị thất thoát do ghi chép cân đo thủ công, theo dõi công nợ/hoa hồng phức tạp và hệ thống phân quyền cứng nhắc không linh hoạt theo từng chi nhánh.",
    },
    architecture: [
      {
        layer: "Operations App",
        nodes: ["Deal & Batch Intake", "Weighing & Classification", "Purchase & Payment Flows"],
      },
      {
        layer: "NestJS 11 Core API",
        nodes: ["Runtime-Configurable RBAC", "Branch & Staff Hierarchy", "E2E Verified Endpoints"],
      },
      {
        layer: "Relational Data Layer",
        nodes: ["PostgreSQL + Prisma", "Transactional Ledger", "Automated Test Suite"],
      },
    ],
    details: {
      en: [
        "Engineered a NestJS 11 + Prisma + PostgreSQL backend featuring admin runtime-configurable authentication, RBAC policies, and organizational hierarchy.",
        "Modeled the full domain lifecycle from Deal & Batch intake through Weighing, Classification, Purchases, Payments, Inventory, and Sales.",
        "Added automated end-to-end tests covering purchase updates and payment reconciliation workflows.",
      ],
      vi: [
        "Phát triển backend NestJS 11 + Prisma + PostgreSQL với hệ thống phân quyền RBAC cấu hình động tại runtime bởi admin và cây tổ chức nhân sự.",
        "Mô hình hóa trọn chuỗi nghiệp vụ từ Deal, Batch, Cân đo, Phân loại đến Thu mua, Thanh toán, Kho và Bán hàng.",
        "Xây dựng bộ kiểm thử tự động end-to-end cho luồng cập nhật phiếu mua và đối soát thanh toán.",
      ],
    },
    tech: ["NestJS 11", "TypeScript", "PostgreSQL", "Prisma", "Runtime RBAC", "E2E Testing"],
    metric: {
      en: "Runtime RBAC · Full Trade Lifecycle",
      vi: "RBAC Động · Chuỗi Nghiệp vụ Khép kín",
    },
    period: "2026 · Active System",
    role: {
      en: "Fullstack & Backend Developer",
      vi: "Fullstack & Backend Developer",
    },
  },
  {
    id: "box-genfarmer-maxcase",
    category: "automation",
    access: "private",
    badge: {
      en: "AI & n8n Automation",
      vi: "AI & n8n Automation",
    },
    badgeColor: "blue",
    title: "Box Genfarmer, Maxcase & Marketing AI Suite",
    summary: {
      en: "Production n8n, Google Apps Script, and RAG automation workflows for standardized content generation, data crawling, operational tracking, and Telegram/Zalo notifications.",
      vi: "Bộ hệ thống tự động hóa bằng n8n, Google Apps Script và RAG giúp chuẩn hóa luồng xử lý nội dung, crawl dữ liệu, theo dõi vận hành và cảnh báo qua Telegram/Zalo.",
    },
    problem: {
      en: "Operations and marketing teams spent hours daily copying data across spreadsheets, researching content manually, and chasing task statuses without error visibility.",
      vi: "Đội vận hành và marketing mất nhiều giờ mỗi ngày để nhập liệu thủ công giữa các bảng tính, tổng hợp nội dung và theo dõi tiến độ mà thiếu cảnh báo lỗi tập trung.",
    },
    architecture: [
      {
        layer: "Triggers & Ingestion",
        nodes: ["Webhooks & Schedules", "Google Sheets / Apps Script", "Data Crawling Pipelines"],
      },
      {
        layer: "n8n & AI Orchestration",
        nodes: ["n8n Multi-Step Workflows", "LLM APIs + RAG / VectorDB", "Validation & Manual Review"],
      },
      {
        layer: "Storage & Alerts",
        nodes: ["Supabase / PostgreSQL", "Docker on Linux VPS", "Telegram & Zalo Alerts"],
      },
    ],
    details: {
      en: [
        "Developed Box Genfarmer and Maxcase System to automate content/data workflows, task handling, and operational tracking with standardized execution steps.",
        "Built AI-assisted marketing pipelines using LLMs, RAG, VectorDB, and LangChain while keeping workflow logic transparent and maintainable.",
        "Designed validation checkpoints, structured logs, manual review steps, and full operational handover documentation.",
      ],
      vi: [
        "Phát triển Box Genfarmer và Maxcase System giúp tự động hóa luồng nội dung/dữ liệu, xử lý tác vụ và theo dõi vận hành theo quy trình chuẩn hóa.",
        "Xây dựng pipeline marketing tích hợp LLM, RAG, VectorDB và LangChain với logic minh bạch, dễ kiểm soát và bảo trì.",
        "Thiết kế các điểm kiểm tra dữ liệu (validation), logging, bước duyệt thủ công và tài liệu bàn giao vận hành đầy đủ.",
      ],
    },
    tech: ["n8n", "Google Apps Script", "LLM APIs", "RAG", "VectorDB", "Supabase", "Docker", "Telegram/Zalo"],
    metric: {
      en: "Production Workflows · Reduced Manual Ops",
      vi: "Vận hành Thực tế · Giảm Thao tác Thủ công",
    },
    period: "12/2025 – Present",
    role: {
      en: "Automation & AI Workflow Engineer",
      vi: "Kỹ sư Automation & AI Workflow",
    },
  },
  {
    id: "sao-han-trixgo-platforms",
    category: "fullstack",
    access: "private",
    badge: {
      en: "Fullstack & High-Speed Web",
      vi: "Fullstack & Hiệu năng Web",
    },
    badgeColor: "blue",
    title: "Hospital Web Platform & Enterprise Article CMS",
    summary: {
      en: "Component-based Next.js/Prisma platforms tuned for Core Web Vitals & Technical SEO (Sao Han Hospital), alongside modular NestJS/MongoDB/Redis backend services deployed with Docker & NGINX (Trixgo).",
      vi: "Nền tảng web Next.js/Prisma tối ưu Core Web Vitals & Technical SEO (Bệnh viện Sao Hàn) cùng hệ thống Backend/CMS NestJS, MongoDB, Redis triển khai Docker & NGINX (Trixgo).",
    },
    problem: {
      en: "Content-heavy commercial and healthcare websites need sub-second page speed, clean SEO indexing, and resilient backend search APIs without relying on costly external vendors.",
      vi: "Các hệ thống web y tế và nội dung lưu lượng lớn đòi hỏi tốc độ tải dưới 1 giây, cấu trúc SEO chuẩn xác và API tìm kiếm backend chịu tải ổn định mà không phụ thuộc đối tác ngoài.",
    },
    architecture: [
      {
        layer: "High-Speed Frontend",
        nodes: ["Next.js (App & Pages Router)", "Core Web Vitals Tuning", "JSON-LD Schema & Sitemap"],
      },
      {
        layer: "Modular Backend APIs",
        nodes: ["NestJS Controller-Service-Repo", "Redis Cache & Sessions", "GA4 & Search Console"],
      },
      {
        layer: "Data & Deployment",
        nodes: ["MongoDB Compound Indexes", "Prisma / PostgreSQL", "Docker + NGINX + AWS S3"],
      },
    ],
    details: {
      en: [
        "Optimized Core Web Vitals (LCP, INP, CLS), caching, and full technical SEO (canonicals, hreflang, redirects, Schema structured data) for hospital web operations.",
        "Architected modular NestJS RESTful APIs with MongoDB compound/text indexes and Redis caching/session management for fast article retrieval.",
        "Managed production deployments directly across Docker, NGINX, VPS, hosting, and AWS S3 storage.",
      ],
      vi: [
        "Tối ưu Core Web Vitals (LCP, INP, CLS), caching và toàn bộ Technical SEO (canonical, hreflang, redirects, Schema) cho hệ thống web bệnh viện.",
        "Thiết kế RESTful API modular bằng NestJS kết hợp compound/text index trên MongoDB và Redis caching/session cho tốc độ truy vấn bài viết cao.",
        "Trực tiếp triển khai và vận hành production trên Docker, NGINX, VPS, hosting và lưu trữ AWS S3.",
      ],
    },
    tech: ["Next.js", "NestJS", "React", "Prisma", "MongoDB", "Redis", "Docker", "NGINX", "GA4 & GSC"],
    metric: {
      en: "Core Web Vitals & 2+ Years Production",
      vi: "Tối ưu Core Web Vitals · 2+ Năm Production",
    },
    period: "08/2023 – Present",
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
      "LLM APIs & Ollama",
      "AI Agent & Tool Calling",
      "RAG & Citations",
      "VectorDB",
      "LangChain",
      "Eval & Regression Gates",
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
      "RBAC & HMAC/JWT Auth",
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
      en: "Databases & Queues",
      vi: "Cơ sở dữ liệu & Hàng đợi",
    },
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis & BullMQ",
      "Supabase",
      "SQLite / MSSQL",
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
