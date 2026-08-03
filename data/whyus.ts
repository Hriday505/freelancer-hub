import { WhyUs} from '@/types/whyus'
import {
  FileText,
  User,
  Target,
  Search,
  LayoutList,
} from "lucide-react";


export const WhyChooseUs: WhyUs[] = [
  {
    id: 1,
    title: "Resume Intelligence",
    summery:
      "Upload your existing resume and let our AI extract the core narrative of your career.",
    icon: FileText,
  },
  {
    id: 2,
    title: "AI Profile Review",
    summery:
      "Review and edit what the AI learned about you to ensure perfectly aligned goals.",
    icon: User,
  },
  {
    id: 3,
    title: "Job Search Blueprint",
    summery:
      "Get a highly personalized strategy report outlining your best roles, keywords, and gaps.",
    icon: Target,
  },
  {
    id: 4,
    title: "Job Match Analyzer",
    summery:
      "Compare specific job descriptions against your profile to see fit scores.",
    icon: Search,
  },
  {
    id: 5,
    title: "Application Tracker",
    summery:
      "Keep all your outreach, interviews, and follow-ups in one organized pipeline.",
    icon: LayoutList,
  },
];