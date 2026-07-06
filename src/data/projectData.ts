export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  previewType: "tracking" | "video-editor" | "semantic-video-chat" | "na" | "database" | "single-image";
  images: string[];
  trait?: {
    label: string;
    color: string;
    headline?: string;
    subheadline?: string;
  };
  important: boolean;
  type: "academic" | "job";
};
export const projectData: Project[] = [
  {
    id: "job-1",
    title: "Video Target Tracking Model",
    subtitle: "Advwhere Limited | 07/2025 – 09/2025",
    description:
      "Reconstructed and functionally replicated a research-based video target tracking model inspired by Sieve using reverse engineering. Applied AI-driven auto-cropping to reformat videos into multiple aspect ratios for short-form content. Batch-processed videos from approximately 3,000 Hong Kong YouTubers with structured JSON tracking outputs. Reduced third-party service dependency and saved the company approximately USD 1.7K in processing costs (≈ USD 0.6 per video).",
    highlights: [
      "Reconstructed and functionally replicated a research-based video target tracking model inspired by Sieve using reverse engineering.",
      "Applied AI-driven auto-cropping to reformat videos into multiple aspect ratios for short-form content.",
      "Batch-processed videos from approximately 3,000 Hong Kong YouTubers with structured JSON tracking outputs.",
      "Reduced third-party service dependency and saved the company approximately USD 1.7K in processing costs (≈ USD 0.6 per video).",
    ],
    previewType: "tracking",
    images: [
      "/projects/video-target-tracking/1.png",
      "/projects/video-target-tracking/2.mp4",
      "/projects/video-target-tracking/3.png"
    ],
    trait: {
      label: "TRACKING AI",
      color: "blue",
      headline: "高效自動追蹤，省時省錢",
      subheadline: "3,000+ YouTuber 批次處理，節省 USD 1.7K 成本"
    }
    ,important: true
    ,type: "job"
  },
  {
    id: "job-2",
    title: "Online Video Editor Integration (Liminal Platform)",
    subtitle: "Advwhere Limited | 07/2025 – 09/2025",
    description:
      "Designed and integrated a web-based online video editor into the existing Liminal platform using Node.js and TypeScript. Planned end-to-end system workflows connecting automated video editing features. Applied SOLID design principles to ensure modularity, maintainability, and extensibility.",
    highlights: [
      "Designed and integrated a web-based online video editor into the existing Liminal platform using Node.js and TypeScript.",
      "Planned end-to-end system workflows connecting automated video editing features.",
      "Applied SOLID design principles to ensure modularity, maintainability, and extensibility.",
    ],
    previewType: "video-editor",
    images: [
      "/projects/video-editor/1.jpeg",
      "/projects/video-editor/2.mp4",
      "/projects/video-editor/3.mp4"
    ],
    trait: {
      label: "MODULAR DESIGN",
      color: "purple",
      headline: "雲端影片編輯，流程自動化",
      subheadline: "SOLID 原則，易擴充易維護"
    }
    ,important: false
    ,type: "job"
  },
  {
    id: "job-3",
    title: "Video Bank & Semantic Video Search System",
    subtitle: "Advwhere Limited | 07/2025 – 09/2025",
    description:
      "Developed a video content bank using Vertex AI RAG for semantic video retrieval. Implemented batch ingestion of subtitle-based content into a vector database. Built a prototype chatbot to assist users in locating topic-specific video segments and generating new video creation ideas.",
    highlights: [
      "Developed a video content bank using Vertex AI RAG for semantic video retrieval.",
      "Implemented batch ingestion of subtitle-based content into a vector database.",
      "Built a prototype chatbot to assist users in locating topic-specific video segments and generating new video creation ideas.",
    ],
    previewType: "semantic-video-chat",
    images: [
      "/projects/semantic-video-search/1.png",
    ],
    trait: {
      label: "SEMANTIC SEARCH",
      color: "green",
      headline: "AI 語意搜尋，精準找片段",
      subheadline: "RAG + 向量資料庫，聊天式檢索"
    }
    ,important: false
    ,type: "job"
  },
  {
    id: "academic-1",
    title: "Dependency-Aware Text to SQL System",
    subtitle: "PolyU | Final year project | 12/2023 – Now",
    description:
      "An academic research project centered on database theory and system design. Improved the reliability of natural language data retrieval on complex enterprise-level databases. Reduces schema ambiguity and complex query errors common in real-world business systems. Achieved more stable and predictable SQL generation, reducing manual debugging and data analysis costs. Validated its practicality on real-world e-commerce datasets.",
    highlights: [
      "An academic research project centered on database theory and system design.",
      "Improved the reliability of natural language data retrieval on complex enterprise-level databases.",
      "Reduces schema ambiguity and complex query errors common in real-world business systems.",
      "Achieved more stable and predictable SQL generation, reducing manual debugging and data analysis costs.",
      "Validated its practicality on real-world e-commerce datasets.",
    ],
    previewType: "database",
    images: [
      "/projects/text-to-sql/1.mp4",
      "/projects/text-to-sql/2.png",
    ],
    trait: {
      label: "DB RELIABILITY",
      color: "orange",
      headline: "穩定 SQL 生成，減少錯誤",
      subheadline: "企業級資料庫，真實電商驗證"
    }
    ,important: false
    ,type: "academic"
  },
  {
    id: "academic-2",
    title: "TripPal",
    subtitle: "HKIIT | Final year project | 12/2023 – 05/2024 | Grade: A",
    description:
      "A product-oriented AI application. Uses an AI engine to analyze and generate personalized travel plans. Combines automation and social interaction to keep users engaged. Simplifies trip planning, reduces decision time, and improves accuracy.",
    highlights: [
      "A product-oriented AI application",
      "Uses an AI engine to analyze and generate personalized travel plans.",
      "Combines automation and social interaction to keep users engaged.",
      "Simplifies trip planning, reduces decision time, and improves accuracy.",
    ],
    previewType: "single-image",

    images: [
      "/projects/trippal/1.jpg",
      "/projects/trippal/2.jpeg",
      "/projects/trippal/3.mp4"
    ],
    trait: {
      label: "AI THINKING",
      color: "yellow",
      headline: "AI 智能規劃，旅程更貼心",
      subheadline: "自動化 + 社交互動，決策快又準"
    }
    ,important: true
    ,type: "academic"
  },
];
