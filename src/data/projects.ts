export type Project = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  summary: string;
  problem: string;
  contribution: string;
  approach: string[];
  challenge: string;
  learning: string;
  next: string;
  stack: string[];
  repository?: string;
  demo?: string;
  visual: "vasool" | "examsaarthi" | "leo";
};

export const projects: Project[] = [
  {
    slug: "examsaarthi",
    name: "ExamSaarthi",
    category: "Accessibility · EdTech",
    subtitle: "Accessibility-first examination and practice platform.",
    summary: "Explores voice and keyboard interaction for learners taking practice tests and examinations.",
    problem: "Digital examinations can present barriers when navigation depends on a single input method. ExamSaarthi explores alternative ways to navigate a test.",
    contribution: "I focused on an examination experience with voice-first and keyboard-oriented interaction, including separate entry points for practice and examinations.",
    approach: [
      "The interface offers voice and keyboard navigation options.",
      "Practice and examination views provide distinct entry points for learners.",
      "Language and accessibility settings let learners adjust the experience.",
    ],
    challenge: "Designing for multiple input methods requires keeping navigation and feedback understandable across each mode.",
    learning: "Accessibility decisions need to be considered throughout the examination workflow. No formal WCAG certification is claimed.",
    next: "Test the workflow with learners using a range of assistive technologies and document the findings.",
    stack: [],
    visual: "examsaarthi",
  },
  {
    slug: "vasool",
    name: "Vasool",
    category: "FinTech · Agentic AI",
    subtitle: "AI-assisted payment recovery prototype.",
    summary: "A Razorpay AI Buildathon 2026 prototype exploring recommendations, policy checks, and human review using synthetic data.",
    problem: "A failed payment can have several causes. Vasool explores a workflow for diagnosing failures, reviewing recommendations, and recording outcomes.",
    contribution: "For the buildathon, I developed a prototype connecting failure diagnosis and recovery recommendations with a reviewable payment workflow.",
    approach: [
      "Root-cause and recovery-strategy agents propose structured recommendations.",
      "Deterministic policy checks route cases to human review or permitted Test Mode actions.",
      "The workflow records decisions and outcomes in an audit trail. The demo uses synthetic data.",
    ],
    challenge: "A recommendation needs a clear decision boundary before any action is taken.",
    learning: "Separating AI suggestions from deterministic decisions makes the workflow easier to review. The prototype does not establish real-world recovered revenue.",
    next: "Expand evaluation across additional synthetic failure scenarios and review the results with operators.",
    stack: ["Python", "FastAPI", "Next.js", "Gemini", "Groq", "Razorpay Test Mode"],
    repository: "https://github.com/Tanmay-502/Vasool",
    visual: "vasool",
  },
  {
    slug: "leo",
    name: "Leo",
    category: "Local AI · Voice",
    subtitle: "Local Windows desktop voice assistant.",
    summary: "A desktop assistant with local language-model interaction, voice and text modes, and persistent memory.",
    problem: "Leo explores how a personal assistant can run its core language-model interaction locally and retain conversation context across sessions.",
    contribution: "I built the Windows assistant around voice and text entry, local model interaction, and persistent conversation memory.",
    approach: [
      "Ollama runs the local language model, with LangGraph coordinating the assistant flow.",
      "SQLite stores conversation memory across sessions.",
      "Optional connected tools, including Google services and web search, require internet access and appropriate setup.",
    ],
    challenge: "Voice interaction needs clear listening, thinking, and speaking states while preserving a usable text mode.",
    learning: "Local model interaction and connected tools have different setup and connectivity requirements.",
    next: "Evaluate speech input across different microphones and refine the feedback shown during each voice state.",
    stack: ["Python", "Ollama", "LangGraph", "SQLite"],
    repository: "https://github.com/Tanmay-502/leo",
    visual: "leo",
  },
];
