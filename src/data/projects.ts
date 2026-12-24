export type Project = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  repository?: string;
  demo?: string;
  visual: "vasool" | "examsaarthi" | "leo";
};

// Public project descriptions are limited to the supplied profile and public sources.
export const projects: Project[] = [
  {
    slug: "examsaarthi",
    name: "ExamSaarthi",
    category: "Accessibility · EdTech",
    subtitle: "Accessibility-focused examination and practice platform.",
    summary: "Explores voice and keyboard interaction for learners taking practice tests and examinations.",
    problem: "Digital examinations can present barriers when navigation depends on a single input method. ExamSaarthi explores alternative ways to navigate a test.",
    approach: [
      "The public interface offers voice and keyboard navigation options.",
      "Practice and examination views provide distinct entry points for learners.",
      "The interface includes language and accessibility settings.",
    ],
    stack: [],
    demo: "https://examsaarthi.vercel.app/",
    visual: "examsaarthi",
  },
  {
    slug: "vasool",
    name: "Vasool",
    category: "FinTech · Agentic AI",
    subtitle: "AI-assisted payment recovery prototype.",
    summary: "A prototype that explores how AI recommendations and deterministic policy checks can support payment recovery.",
    problem: "A failed payment can have several causes. Vasool explores a workflow for diagnosing failures, reviewing recommendations, and recording outcomes.",
    approach: [
      "Root-cause and recovery-strategy agents propose structured recommendations.",
      "A deterministic policy layer routes cases to review or permitted Test Mode actions.",
      "The workflow records decisions and outcomes in an audit trail. The demo uses synthetic data.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "Gemini", "Groq", "Razorpay Test Mode"],
    repository: "https://github.com/Tanmay-502/Vasool",
    demo: "https://vasool-two.vercel.app/",
    visual: "vasool",
  },
  {
    slug: "leo",
    name: "Leo",
    category: "Local AI · Voice",
    subtitle: "Local personal voice assistant for Windows.",
    summary: "A desktop assistant with local language-model interaction, voice and text modes, and persistent memory.",
    problem: "Leo explores how a personal assistant can run its core language-model interaction locally and retain conversation context across sessions.",
    approach: [
      "Ollama runs the local language model, with LangGraph coordinating the assistant flow.",
      "SQLite stores conversation memory across sessions.",
      "Optional connected tools, including Google services and web search, require internet access and appropriate setup.",
    ],
    stack: ["Python", "Ollama", "LangGraph", "SQLite"],
    repository: "https://github.com/Tanmay-502/leo",
    visual: "leo",
  },
];
