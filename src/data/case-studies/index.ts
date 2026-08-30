import type { CaseStudySection } from "@/lib/case-study";
import { headoutCaseStudy } from "./headout";
import { medoraAiCaseStudy } from "./medora-ai";
import { sipnovaCaseStudy } from "./sipnova";

export const caseStudies: Record<string, CaseStudySection[]> = {
  headout: headoutCaseStudy,
  "medora-ai": medoraAiCaseStudy,
  sipnova: sipnovaCaseStudy,
};
