export interface FeaturedWork {
  slug: string;
  co: string;
  logo: string;
  title: string;
  brief: string;
  type: "blue" | "pink";
}

export const featuredWorks: FeaturedWork[] = [
  {
    slug: "even-internalisation",
    co: "Even Healthcare",
    logo: "even",
    title: "Driving Cashless Adoption at Even",
    brief:
      "Identified low cashless adoption as a key operational and business bottleneck, and developed a strategy to increase internalisation to 15% while improving the user experience.",
    type: "pink",
  },
  {
    slug: "donedeal-investors",
    co: "Done Deal",
    logo: "donedeal",
    title: "Onboarding 100+ Investors at Done Deal",
    brief:
      "Repositioned an acquisition-led platform to support the growing pace of India's funding ecosystem, reshaping the product and operating model to enable faster, more scalable deal execution.",
    type: "blue",
  },
  {
    slug: "darwinbox-transfers",
    co: "Darwinbox",
    logo: "darwinbox",
    title: "Fixing Employee Transfers at Darwinbox",
    brief:
      "Employee transfers disrupted reporting hierarchies and workflows because configurations were tied to individual employee IDs. Introduced a position-based framework, linking responsibilities, workflows, and hierarchy to a reusable Position ID rather than the employee occupying it.",
    type: "blue",
  },
];
