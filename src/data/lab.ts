export interface LabItem {
  slug: string;
  title: string;
  brief: string;
  image?: string;
  href: string;
}

// Add a product deck or demo: drop a PDF in public/lab/ (or link a Loom/live
// demo directly), an optional thumbnail in public/lab/thumbs/, then add an entry here.
export const labItems: LabItem[] = [
  {
    slug: "settlement-ledger",
    title: "Final Settlement Automation",
    brief:
      "Built a multi-agent AI system that automates employee final settlements by combining policy-based calculations, clearance checks, and HR data extraction. Built end-to-end on Lyzr Studio, with an orchestrated workflow and deployed frontend for HR review.",
    image: "/lab/thumbs/settlement-ledger.png",
    href: "https://www.loom.com/share/bbc2036b2b5b4d638599e21a682715da",
  },
  {
    slug: "promigos-twitter-case",
    title: "Twitter Engagement & Monetisation Strategy",
    brief:
      "Proposed product strategy to improve user and creator engagement through personalised content discovery and creator-led monetisation, while strengthening Twitter's ad revenue engine.",
    image: "/lab/thumbs/promigos-twitter-case.png",
    href: "/lab/promigos-twitter-case.pdf",
  },
  {
    slug: "resume-match-stack-ranking",
    title: "Resume Match & Stack Ranking",
    brief:
      "Designed a configurable resume-scoring framework to help recruiters objectively rank applicants, reduce manual screening effort, and surface the strongest candidates faster.",
    image: "/lab/thumbs/resume-match-stack-ranking.png",
    href: "/lab/resume-match-stack-ranking.pdf",
  },
  {
    slug: "yulu-activation-engagement",
    title: "Yulu — Activation & Engagement Strategy",
    brief:
      "Identified key drop-offs in the post-registration ride journey through user research, then designed and prioritised product interventions to increase rides per user.",
    image: "/lab/thumbs/yulu-activation-engagement.png",
    href: "/lab/yulu-activation-engagement.pdf",
  },
  {
    slug: "invoice-automation",
    title: "Invoice Automation",
    brief:
      "Built an n8n workflow that watches Gmail for incoming invoices, classifies and extracts data from PDFs and images via Gemini, and outputs structured, review-ready records.",
    image: "/lab/thumbs/invoice-automation.png",
    href: "https://www.loom.com/share/c835d3d86bb248fc8e988803c37d697b",
  },
];
