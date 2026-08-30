export interface SkillCategory {
  label: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: "Product",
    skills: [
      "Product Strategy",
      "Documentation",
      "Sprint Planning",
      "Metrics",
      "Stakeholder Management",
      "Problem-Solving",
      "Design",
    ],
  },
  {
    label: "AI",
    skills: [
      "AI Product Thinking",
      "GenAI & RAG",
      "Agentic AI",
      "Agent Evaluation",
      "Prompt Engineering",
      "Feature Engineering",
    ],
  },
  {
    label: "Data",
    skills: [
      "Data Analytics",
      "Data Interpretation",
      "Data Representation",
      "SQL",
      "Excel",
      "Pendo",
      "PostHog",
      "Clevertap",
    ],
  },
];
