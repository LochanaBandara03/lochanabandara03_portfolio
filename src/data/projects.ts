export interface ProjectItem {
  slug: string
  index: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  image: string
  tags: string[]
  github: string
  roleFocus: string[]
  overview: string[]
  architecture: {
    label: string
    detail: string
  }[]
  highlights: string[]
}

export const projects: ProjectItem[] = [
  {
    slug: 'vouch-ai',
    index: '01',
    title: 'Vouch AI — Multi-Agent Financial Audit System',
    shortTitle: 'Vouch AI',
    tagline: 'Agents find it. Evidence proves it. You decide.',
    description:
      'LangGraph procure-to-pay audit workflow combining deterministic pandas rule detection with local FastEmbed + Chroma policy citation and Postgres-checkpointed human-in-the-loop review gates.',
    image: '/projects/vouch-ai.jpg',
    tags: [
      'LangGraph',
      'FastAPI',
      'PostgreSQL',
      'pandas',
      'FastEmbed',
      'ChromaDB',
      'Next.js 15',
      'Supabase',
    ],
    github: 'https://github.com/LochanaBandara03/Vouch-AI',
    roleFocus: ['AI Engineering', 'Data Engineering', 'Forward Deployed'],
    overview: [
      'Vouch AI is a multi-agent financial audit system for procure-to-pay data across purchase orders, invoices, payments, and journal entries. It runs an audit as a stateful LangGraph workflow, attaches row-level evidence to every finding, and cites the exact company policy clause each finding breaks.',
      'Control failures hide in the gaps between tables — a payment made twice, an invoice larger than its purchase order, or a person approving their own payment. Detection is deterministic pandas code that returns verifiable evidence, while LLMs plan the audit, map policy clauses, and write the executive summary with deterministic fallbacks so demos and tests run without an API key.',
    ],
    architecture: [
      {
        label: 'Workflow Graph',
        detail:
          'planner -> detector -> compliance -> request_review -> review_gate (pause) -> reporter',
      },
      {
        label: 'Backend & Agents',
        detail: 'FastAPI, psycopg 3, LangGraph with Postgres checkpointer, optional LangChain chat model',
      },
      {
        label: 'Policy Search & Rules',
        detail: 'FastEmbed (BAAI/bge-small-en-v1.5, local 384-dim) + ChromaDB on disk; pandas deterministic rules',
      },
      {
        label: 'Frontend & Data',
        detail: 'Next.js 15, React 19, Tailwind 4, Supabase Postgres, Auth (JWT), and Realtime',
      },
    ],
    highlights: [
      'Deterministic rule engine covering 7 audit checks: duplicate_payment, segregation_of_duties, approval_limit_breach, ghost_vendor, invoice_po_mismatch, unrecorded_payment, and off_hours_posting.',
      'Postgres-checkpointed human-in-the-loop review gate pauses high-risk findings for minutes or days without blocking processes and resumes cleanly on confirmation.',
      'Seeded synthetic data generator plants known anomalies with a private answer key to measure precision and recall per audit rule.',
    ],
  },
  {
    slug: 'rag-constitution',
    index: '02',
    title: 'RAG-Based AI Assistant on Constitution of Sri Lanka',
    shortTitle: 'Constitution RAG Assistant',
    tagline: 'Source-backed legal retrieval over constitutional text.',
    description:
      'Built a retrieval-augmented AI assistant delivering source-backed answers to complex constitutional and legal questions without manually reading entire legal documents.',
    image: '/projects/rag-constitution.jpg',
    tags: ['RAG', 'LangChain', 'ChromaDB', 'LLaMA 3.2', 'Ollama'],
    github: '',
    roleFocus: ['AI Engineering', 'RAG Systems'],
    overview: [
      'Designed a local Retrieval-Augmented Generation (RAG) pipeline over the Constitution of Sri Lanka so users can ask natural-language legal questions and receive grounded answers tied to retrieved constitutional provisions.',
      'Running LLaMA 3.2 locally via Ollama paired with ChromaDB vector search keeps inference private, reproducible, and free of external API dependencies.',
    ],
    architecture: [
      {
        label: 'Document Chunking & Indexing',
        detail: 'Constitutional text segmented and indexed into ChromaDB via LangChain',
      },
      {
        label: 'Local LLM Inference',
        detail: 'LLaMA 3.2 served locally through Ollama for grounded answer synthesis',
      },
      {
        label: 'Retrieval Pipeline',
        detail: 'Semantic vector similarity lookup surfacing relevant clauses before generation',
      },
    ],
    highlights: [
      'Eliminates manual scanning across lengthy constitutional articles by retrieving relevant sections directly.',
      'Fully local execution stack using Ollama, LLaMA 3.2, LangChain, and ChromaDB.',
    ],
  },
  {
    slug: 'smart-traffic',
    index: '03',
    title: 'Smart Traffic Light Management System',
    shortTitle: 'Smart Traffic Management',
    tagline: 'Real-time computer vision for dynamic intersection timing.',
    description:
      'Engineered a real-time AI traffic control system using computer vision and machine learning to reduce urban intersection congestion through dynamic signal timing.',
    image: '/projects/traffic-management.jpg',
    tags: ['YOLOv5', 'Computer Vision', 'Machine Learning', 'Python', 'PyQt5', 'Streamlit'],
    github: 'https://github.com/LochanaBandara03/Traffic-management-system',
    roleFocus: ['AI Engineering', 'Computer Vision', 'Forward Deployed'],
    overview: [
      'Built a computer-vision traffic signal controller that replaces fixed-timer intersections with adaptive signal phases driven by real-time vehicle detection.',
      'YOLOv5 detects and counts vehicles per lane from video feeds, feeding a Python control loop and interactive PyQt5 / Streamlit monitoring interfaces.',
    ],
    architecture: [
      {
        label: 'Vision Detection',
        detail: 'YOLOv5 object detection estimating per-lane vehicle density in real time',
      },
      {
        label: 'Signal Logic',
        detail: 'Python adaptive timing controller allocating green phases based on queue load',
      },
      {
        label: 'Operator Interfaces',
        detail: 'Desktop PyQt5 control view and Streamlit dashboard for live monitoring',
      },
    ],
    highlights: [
      'Connects real-time object detection directly to intersection phase scheduling.',
      'Includes both PyQt5 and Streamlit interfaces for simulation and visual inspection.',
    ],
  },
  {
    slug: 'lstm-next-word',
    index: '04',
    title: 'LSTM-Based Next Word Prediction System',
    shortTitle: 'LSTM Next Word Prediction',
    tagline: 'Sequence modeling on classical literary text.',
    description:
      "Trained LSTM and GRU sequence models on Shakespeare's Hamlet for context-aware next-word prediction with NLTK preprocessing and an interactive Streamlit interface.",
    image: '/projects/lstm-prediction.jpg',
    tags: ['TensorFlow', 'LSTM / GRU', 'Python', 'NLTK', 'Streamlit', 'NumPy'],
    github: '',
    roleFocus: ['AI Engineering', 'Deep Learning'],
    overview: [
      "Implemented and compared LSTM and GRU recurrent neural network architectures trained on Shakespeare's Hamlet to predict the next token given preceding context.",
      'Paired NLTK tokenization and n-gram sequence preparation with a TensorFlow training pipeline and an interactive Streamlit front-end for live text completion.',
    ],
    architecture: [
      {
        label: 'Text Preprocessing',
        detail: 'NLTK corpus tokenization, vocabulary indexing, and padded NumPy input sequences',
      },
      {
        label: 'Sequence Models',
        detail: 'TensorFlow Embedding + stacked LSTM and GRU recurrent layers',
      },
      {
        label: 'Interactive Demo',
        detail: 'Streamlit UI for entering seed phrases and inspecting predicted continuations',
      },
    ],
    highlights: [
      'Compares LSTM and GRU sequence modeling behavior on a classic literary corpus.',
      'End-to-end pipeline from raw text preprocessing to interactive Streamlit inference.',
    ],
  },
]

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug)
}
