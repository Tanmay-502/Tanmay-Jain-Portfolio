export type ArchitectureStage = {
  id: string;
  title: string;
  group: "Indexing" | "Question flow";
  description: string;
  file: string;
};

const source = "https://github.com/Tanmay-502/Quill/blob/main/";
export const quillSource = source;
export const quillRepository = "https://github.com/Tanmay-502/Quill";

// Based on backend/api/main.py and the corresponding agent modules.
export const stages: ArchitectureStage[] = [
  {
    id: "ingest", title: "Ingest", group: "Indexing",
    description: "The ingestion agent extracts document text and tables, keeping page information for later retrieval and citations.",
    file: "backend/agents/ingestion_agent.py",
  },
  {
    id: "index", title: "Chunk & embed", group: "Indexing",
    description: "The chunking agent splits page text and tables into chunks, creates embeddings, and stores the chunks and metadata in Qdrant.",
    file: "backend/agents/chunking_agent.py",
  },
  {
    id: "retrieve", title: "Retrieve", group: "Question flow",
    description: "The retrieval agent rewrites Q&A queries, searches Qdrant for similar chunks, and reranks results with BM25. Multi-document searches allocate results per document.",
    file: "backend/agents/retrieval_agent.py",
  },
  {
    id: "reason", title: "Reason", group: "Question flow",
    description: "The reasoning agent builds context from retrieved chunks and calls the Groq model with prompts for Q&A, summaries, or quizzes.",
    file: "backend/agents/reasoning_agent.py",
  },
  {
    id: "cite", title: "Cite", group: "Question flow",
    description: "The citation agent maps the answer to source filenames and pages and prepares supporting answer metadata.",
    file: "backend/agents/citation_agent.py",
  },
  {
    id: "history", title: "Save history", group: "Question flow",
    description: "The API saves the question, answer, and citations to PostgreSQL through the response agent. The API also uses Redis for cached pipeline results.",
    file: "backend/agents/response_agent.py",
  },
];
