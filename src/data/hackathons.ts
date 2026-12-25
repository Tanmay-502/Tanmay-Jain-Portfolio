export type Competition = {
  id: string;
  name: string;
  organization: string;
  organizationLabel?: string;
  date?: string;
  category: string;
  status: "participation" | "excellence" | "concept";
  description: string;
  project?: string;
  team?: string;
  repository?: string;
  certificate?: string;
};

export const hackathons: Competition[] = [
  {
    id: "accelerate-26",
    name: "ACCelerate'26",
    organization: "Amity Coding Club, Gwalior",
    date: "02–04 June 2026",
    category: "Generative AI · Build challenge",
    status: "concept",
    project: "BusTrack Bharat",
    description: "A rural transit and bus-tracking concept explored during the build challenge.",
  },
  {
    id: "tata-imagination",
    name: "Tata Imagination Challenge 2026",
    organization: "Tata Group",
    date: "2026",
    category: "Quiz · Competition",
    status: "participation",
    description: "Participated in the Tata Quiz of the Tata Imagination Challenge.",
    certificate: "/documents/hackathons/tata-imagination-challenge-2026.pdf",
  },
  {
    id: "ieee-hacksynapse",
    name: "IEEE HackSynapse 2026",
    organization: "Madhav Institute of Technology and Science",
    date: "2026",
    category: "National hackathon · 36 hours",
    status: "participation",
    description: "Participated in the national-level 36-hour hackathon.",
    certificate: "/documents/hackathons/ieee-hacksynapse-2026.pdf",
  },
  {
    id: "catalyst",
    name: "Catalyst — Solo AI Hackathon",
    organization: "Makers Need More (MnM)",
    category: "Solo · AI hackathon",
    status: "participation",
    description: "Participated in a solo competition focused on AI.",
    certificate: "/documents/hackathons/catalyst-solo-ai-hackathon.pdf",
  },
  {
    id: "ai-synergy",
    name: "AI Synergy Hackathon 2026",
    organization: "Gwalior AI Summit",
    organizationLabel: "Associated event",
    date: "29–30 October 2026",
    category: "Civic tech · AI hackathon",
    status: "participation",
    team: "Git Squad",
    project: "Jan-Sakshya AI",
    description: "Our team proposed an early-stage civic-tech prototype for grievance routing and review. The implementation remains in progress.",
    repository: "https://github.com/Tanmay-502/jan-sakshya-ai",
    certificate: "/documents/hackathons/ai-synergy-hackathon-2026.pdf",
  },
  {
    id: "campuscrew-quiz",
    name: "CampusCrew Quiz",
    organization: "CampusCrew",
    date: "Certificate issued December 2026",
    category: "Quiz · Competition",
    status: "excellence",
    description: "Received a certificate of excellence recognizing performance in CampusCrew quizzes.",
    certificate: "/documents/hackathons/campuscrew-quiz-redacted.pdf",
  },
];

export const statusLabels: Record<Competition["status"], string> = {
  participation: "Participation",
  excellence: "Certificate of excellence",
  concept: "Project concept",
};
