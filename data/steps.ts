import {
  Upload,
  FileSignature,
  SlidersHorizontal,
  Settings,
  Target,
} from "lucide-react";

import { Steps } from "@/types/steps";

export const OurSteps: Steps[] = [
  {
    id: "upload-resume",
    step: 1,
    icon: Upload,
    titel: "Upload resume",
    desc: "Drop your PDF or Word document.",
  },
  {
    id: "review-ai-profile",
    step: 2,
    icon: FileSignature,
    titel: "Review AI profile",
    desc: "Tweak the extracted data.",
  },
  {
    id: "set-preference",
    step: 3,
    icon: SlidersHorizontal,
    titel: "Set preference",
    desc: "Location, salary, and work mode.",
  },
  {
    id: "generate-blueprint",
    step: 4,
    icon: Settings,
    titel: "Generate blueprint",
    desc: "Let AI crunch the numbers.",
  },
  {
    id: "apply-smarter",
    step: 5,
    icon: Target,
    titel: "Apply smarter",
    desc: "Use your strategy to win.",
  },
];