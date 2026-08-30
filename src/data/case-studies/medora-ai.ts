import type { CaseStudySection } from "@/lib/case-study";

export const medoraAiCaseStudy: CaseStudySection[] = [
  {
    num: "01",
    title: "The Problem",
    subtitle: "Making veterinary documentation seamless",
    body: [
      "AI in healthcare is increasingly dependent on the availability of **structured, high-quality clinical data**. Yet veterinary healthcare in India remains largely fragmented, with limited systems for consistently capturing clinical information.",
      "We saw an opportunity to solve this at the workflow level. Today, veterinarians spend additional time after consultations manually documenting the interaction into a structured **SOAP note**. This creates unnecessary documentation effort, adds fatigue, and takes away time that could otherwise be spent on consultations.",
      "The question became:",
    ],
    quote:
      "How can we make structured clinical documentation seamless, without adding another task to the veterinarian's workflow?",
  },
  {
    num: "02",
    title: "Understanding the Workflow",
    subtitle: "Learning how veterinary practices operate",
    body: [
      "We spoke with **50+ veterinary practitioners** and studied how traditional veterinary hospitals manage consultations and clinical documentation.",
      "Rather than starting with a technology-first solution, we focused on understanding the existing workflow and identifying where documentation created friction.",
    ],
  },
  {
    num: "03",
    title: "Qualifying the Opportunity",
    subtitle: "Identifying where AI could create the most leverage",
    body: [
      "Our research led us to a simple insight: the consultation already contains most of the information needed to create a structured clinical record.",
      "Instead of asking veterinarians to document the consultation after it happens, we explored whether **the conversation itself could become the source of the medical record**.",
      "This shifted the opportunity from digitising documentation to **eliminating the documentation burden altogether.**",
    ],
  },
  {
    num: "04",
    title: "Defining the Solution",
    subtitle: "Turning the consultation into a structured clinical record",
    body: [
      "We built Medora AI to understand the consultation in real time and automatically generate a structured SOAP note.",
      "The veterinarian could then **review and edit the generated note**, while Medora also assisted with structuring the treatment plan before the final outcome was shared with the patient.",
    ],
    quote: "Consult → Capture → Structure → Review → Finalise",
  },
  {
    num: "05",
    title: "Building & Iterating",
    subtitle: "Evolving the product around the veterinary workflow",
    body: [
      "We developed the product iteratively, refining how the AI interpreted conversations and translated them into clinically relevant structured outputs.",
      "The underlying system used a **hybrid RAG architecture and prompt directory** to ground the model and improve the quality and consistency of the generated SOAP notes.",
      "The focus throughout was simple: **make the output useful enough to fit naturally into a veterinarian's existing workflow.**",
    ],
  },
  {
    num: "06",
    title: "Validating the Product",
    subtitle: "Testing whether the output was clinically useful",
    body: [
      "We tested Medora using sample veterinary cases and evaluated the generated SOAP notes with the help of a practising veterinary practitioner.",
      "This allowed us to assess whether the output accurately captured the consultation and whether the resulting structure was useful for future reference.",
      "We then took the product to the market through direct conversations with veterinary clinics, addressing their questions and concerns around the solution.",
    ],
  },
  {
    num: "07",
    title: "Validating Demand",
    subtitle: "Taking Medora beyond the prototype",
    body: [
      "Through direct outreach and conversations with veterinary clinics, we generated **interest from 70+ clinics** in having a solution like Medora.",
      "This gave us an early signal that the problem extended beyond documentation efficiency and that there was genuine market interest in **AI-assisted veterinary workflows**.",
      "The idea also held up outside the market conversations. Taken to national hackathons and AI conferences, Medora placed **2nd at AI in MedTech**, **Nationals 3rd Place at the GenAI Buildathon (Emergent × Entrepreneurs First)**, and reached the **finals of the OpenAI × NxtWave hackathon**, hosted alongside the AI Impact Summit — independent validation that the problem and the approach resonated beyond our own conviction.",
    ],
  },
  {
    num: "08",
    title: "Making Structured Data a By-Product of Better Workflows",
    subtitle: "The bigger picture",
    body: [
      "Medora demonstrated how a simple workflow intervention could solve an immediate operational problem for veterinarians while addressing a much larger industry gap.",
      "**Less time spent documenting. Less documentation fatigue. More structured clinical data.**",
    ],
    quote:
      "The broader vision: make structured veterinary data collection seamless by making it a natural by-product of every consultation.",
  },
];
