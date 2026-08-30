import type { CaseStudySection } from "@/lib/case-study";

export const headoutCaseStudy: CaseStudySection[] = [
  {
    num: "01",
    title: "The Problem",
    subtitle: "Identifying the opportunity",
    body: [
      "We began by examining Headout's London theatre funnel to understand the scale of the opportunity. The analysis showed **~13% conversion**, alongside an estimated **$879K in missed revenue** if conversion rates had held steady. We also observed an approximately **10% decline in absolute RoAS**, pointing to increasing inefficiency in acquisition.",
      "The question was not simply “How do we increase conversion?” but:",
    ],
    quote: "Where in the journey are users dropping off, and what is causing the leakage?",
  },
  {
    num: "02",
    title: "Understanding the Market",
    subtitle: "Establishing the broader context",
    body: [
      "We first looked at how the London theatre market was evolving and how users were interacting with theatre-booking platforms. This helped us understand the competitive landscape, booking behaviour, and the different factors influencing discovery and purchase.",
    ],
  },
  {
    num: "03",
    title: "Understanding the User",
    subtitle: "Going beyond the numbers to understand behaviour",
    body: [
      "We conducted primary user research across different stages of the funnel to understand how users discovered shows, evaluated options, selected seats, and ultimately made a booking.",
      "The research revealed that users often **juggled between Google and Headout**, struggled to discover the right shows, and experienced uncertainty when selecting seats.",
    ],
  },
  {
    num: "04",
    title: "Qualifying the Problem",
    subtitle: "Pinpointing what was actually worth solving",
    body: [
      "We combined the qualitative insights with funnel-level data to determine where the biggest opportunities existed.",
      "The analysis highlighted meaningful friction around **show discovery, availability checks, and seat selection**, with conversion leakage concentrated at key stages of the journey.",
      "This helped us narrow the problem from a broad “conversion challenge” to specific opportunities across:",
    ],
    quote: "Discovery → Consideration → Selection → Purchase",
  },
  {
    num: "05",
    title: "Benchmarking the Experience",
    subtitle: "Understanding what better experiences did differently",
    body: [
      "We benchmarked Headout against key competitors across discovery, show pages, availability, seat selection, and checkout.",
      "The analysis showed that while Headout performed strongly on **trust and mobile UX**, there were opportunities to improve **local theatre discovery and seat-selection optimisation**.",
    ],
  },
  {
    num: "06",
    title: "Defining the Solution",
    subtitle: "Turning insights into focused interventions",
    body: [
      "We translated these findings into targeted product and growth opportunities across the funnel.",
      "These included **intelligent show discovery, funnel enhancements, and targeted interventions for users who dropped off at specific stages**.",
    ],
  },
  {
    num: "07",
    title: "Estimating the Impact",
    subtitle: "Connecting solutions to measurable outcomes",
    body: ["We then quantified the potential impact of each intervention."],
    table: {
      headers: ["Opportunity", "Estimated CVR uplift"],
      rows: [
        ["Targeted marketing", "+0.2% to +0.6%"],
        ["Intelligent show discovery", "+0.5% to +0.9%"],
        ["Funnel enhancements", "+1.3% to +1.7%"],
        ["Overall Impact", "2.7% to 5%"],
      ],
    },
  },
  {
    num: "08",
    title: "Taking the Work to Headout",
    subtitle: "Bringing it all together",
    body: [
      "We brought together the market analysis, user research, quantified problem areas, competitive insights, and proposed interventions into a cohesive product strategy.",
      "**The final work was presented to the Headout team.**",
    ],
    quote: "From identifying the leakage to defining a data-backed path to improve conversion.",
  },
];
