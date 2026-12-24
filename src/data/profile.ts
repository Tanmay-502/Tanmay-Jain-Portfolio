export const profile = {
  name: "Tanmay Jain",
  email: "jaintanmay502@gmail.com",
  github: "https://github.com/Tanmay-502",
  linkedin: "https://www.linkedin.com/in/tanmay-jain09",
  introduction: "CSE (AI & ML) undergraduate. Open to Summer 2027 internships.",
};

export const experience = {
  organization: "Bitsquad Software Pvt. Ltd.",
  role: "AI & ML Intern",
  location: "Indore, Madhya Pradesh",
  period: "03 July – 17 August 2026",
  duration: "45 days",
  certificate: "/documents/bitsquad-internship-certificate.pdf",
};

export const leadership = {
  organization: "CampusCrew",
  role: "Campus Ambassador",
  status: "Current role",
  description: "Selected through a nationwide application process to represent CampusCrew at Amity University Madhya Pradesh, Gwalior.",
  image: "/images/campuscrew-ambassador-card.webp",
};

export const education = {
  institution: "Amity University Madhya Pradesh, Gwalior",
  degree: "B.Tech, Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  period: "2024–2028",
  cgpa: "7.32/10 through Semester IV",
};

export const milestones = [
  { title: "AI & ML internship completed", context: "Bitsquad Software · August 2026", link: experience.certificate, label: "View certificate" },
  { title: "CampusCrew Ambassador selection", context: "Nationwide application process", link: "#leadership", label: "View leadership role" },
];

export const skillGroups = [
  ["Programming", "Python, C, C++, Java, JavaScript, TypeScript, SQL, HTML, CSS"],
  ["AI, ML & GenAI", "RAG, LLM integration, Agentic AI, LangChain, LangGraph, embeddings, Scikit-learn, TensorFlow, Keras, Hugging Face"],
  ["Data", "NumPy, Pandas, OpenCV, NLTK, Sentence Transformers"],
  ["Backend", "FastAPI, REST APIs, asyncio"],
  ["Frontend", "React, Next.js, SCSS"],
  ["Databases & infrastructure", "PostgreSQL, SQLite, Redis, Qdrant, Supabase, Docker"],
  ["Tools & deployment", "Git, GitHub, Railway, Vercel, Streamlit, Ollama"],
];

// Confirmed credentials only. Infosys is withheld pending recipient verification.
export const credentials = [
  {
    title: "Oracle Agentic AI Certified Foundations Associate",
    issuer: "Oracle University", date: "22 August 2026", badge: "/images/oracle-agentic.webp",
  },
  {
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University", date: "22 August 2026", badge: "/images/oracle-oci.webp",
  },
  {
    title: "Crash Course on Python",
    issuer: "Google · Coursera", date: "25 June 2026",
    link: "https://coursera.org/verify/GEUW8FA55NKL",
  },
];

// Set only after the final public domain is known.
export function siteOrigin(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
}
