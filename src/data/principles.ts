export interface Principle {
  num: string;
  title: string;
  desc: string;
  isQuote?: boolean;
}

export const principles: Principle[] = [
  {
    num: "01",
    title: "Define problems",
    desc: "Half the work is knowing what actually matters.",
  },
  {
    num: "02",
    title: "Seek truth",
    desc: "Research deeply, understand people, context and systems.",
  },
  {
    num: "03",
    title: "Think from first principles",
    desc: "Question assumptions and rebuild from the ground up.",
  },
  {
    num: "04",
    title: "Move fast",
    desc: "Deploy in stages, and keep momentum alive.",
  },
  {
    num: "05",
    title: "Create experiences",
    desc: "Design for impact, emotion, and delight.",
  },
  {
    num: "06",
    title: "Build to last",
    desc: "Quality and scalability are the real leverage.",
  },
  {
    num: "07",
    title: "Measure outcomes",
    desc: "If you can't measure it, you can't improve it.",
  },
  {
    num: "08",
    title: "Beyond the launch",
    desc: "Growth and refinement never stop.",
  },
];
