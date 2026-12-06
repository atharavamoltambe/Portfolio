/**
 * Selected projects in exact order: AgriNex, NovaGuard, Scam Shield.
 * Add real `repoUrl` or `liveUrl` strings when available; leave null otherwise.
 */
export const projects = [
  {
    id: "agrinex",
    title: "AgriNex",
    tagline: "A farmer-focused technology project",
    status: "Implemented",
    layout: "featured",
    problem:
      "Farmers often have to piece together crop guidance, irrigation planning, and peer advice from disconnected tools that are not built around everyday field decisions.",
    contribution:
      "Designed the system structure and built the core application modules bringing crop guidance, smart irrigation inputs, community interaction, and plant disease detection workflows into one place.",
    implementation:
      "Organized into distinct functional modules so crop recommendations, irrigation parameters, and community threads share consistent data structures without tightly coupling the UI to a single service.",
    lessonsLearned:
      "Keeping domain modules decoupled early makes it much easier to iterate on one workflow—such as disease detection—without breaking existing farm records.",
    technologies: ["Python", "REST APIs", "Modular Web Architecture"],
    image: "/images/agrinex.jpg",
    imageAlt:
      "AgriNex Smart Agriculture Hub dashboard showing weather, active crop tracker, watering scheduler, AI recommendations, and mandi prices",
    repoUrl: null,
    liveUrl: null,
    nodes: [
      {
        id: "crop",
        label: "Crop Guidance",
        role: "Input & Advisory",
        detail: "Structures seasonal crop information and soil/region parameters for quick reference.",
      },
      {
        id: "irrigation",
        label: "Smart Irrigation",
        role: "Scheduling Logic",
        detail: "Organizes moisture and watering inputs into actionable irrigation guidance.",
      },
      {
        id: "community",
        label: "Community Space",
        role: "Peer Exchange",
        detail: "Enables farmers to share observations and ask practical field questions.",
      },
      {
        id: "disease",
        label: "Disease Detection",
        role: "Image Workflow",
        detail: "Provides an entry point for submitting leaf images for preliminary plant health checks.",
      },
    ],
  },
  {
    id: "novaguard",
    title: "NovaGuard",
    tagline: "An astronaut health-monitoring and mission record system",
    status: "Implemented",
    layout: "pipeline",
    problem:
      "Tracking daily crew health logs alongside mission checklists requires clear structure and auditability so records stay organized over long schedules.",
    contribution:
      "Built the backend API layer and relational data model for logging daily health records, organizing assessments, and managing mission-related checklists.",
    implementation:
      "Implemented REST endpoints with FastAPI backed by PostgreSQL tables separating daily vitals logs, assessment entries, and checklist states. Designed strictly for record organization—not medical diagnosis or clinical prediction.",
    lessonsLearned:
      "Defining explicit boundaries in data models—such as keeping recorded observations separate from clinical conclusions—prevents misleading assumptions in health-adjacent software.",
    technologies: ["FastAPI", "PostgreSQL", "REST APIs"],
    image: "/images/novaguard.jpg",
    imageAlt:
      "NovaGuard Mission Dashboard showing daily crew health vitals, radiation dosimetry records, and daily flight checklists",
    repoUrl: null,
    liveUrl: null,
    nodes: [
      {
        id: "logs",
        label: "Daily Health Records",
        role: "Structured Input",
        detail: "Captures timestamped daily crew entries and routine assessment logs in a consistent format.",
      },
      {
        id: "checklists",
        label: "Mission Checklists",
        role: "Operations State",
        detail: "Tracks completion status and notes for scheduled mission-related routines.",
      },
      {
        id: "api",
        label: "FastAPI Service",
        role: "Validation & Routing",
        detail: "Validates incoming payloads, enforces schema rules, and exposes predictable REST endpoints.",
      },
      {
        id: "db",
        label: "PostgreSQL Store",
        role: "Relational Persistence",
        detail: "Stores normalized health records and checklist histories with clear foreign-key relationships.",
      },
    ],
  },
  {
    id: "scam-shield",
    title: "Scam Shield",
    tagline: "A scam-message checking project focused on Indian scam patterns",
    status: "In Progress",
    statusNote: "Rule-based checks and OCR upload are implemented; RAG and LLM explanations are planned.",
    layout: "split",
    problem:
      "Many deceptive SMS, UPI, and messaging scams in India rely on urgency, fake KYC alerts, or spoofed links that are easy to miss without inspecting the specific warning signs.",
    contribution:
      "Developed the backend evaluation pipeline for checking suspicious text messages and extracting text from uploaded screenshots using OCR.",
    implementation:
      "Implemented rule-based pattern checks tailored to common Indian scam indicators alongside an image/OCR upload path. Retrieval-augmented generation (RAG) and LLM-generated explanations are planned next and not yet complete.",
    lessonsLearned:
      "Deterministic rule checks are fast, transparent, and easy to debug—giving a reliable baseline before layering probabilistic AI explanations on top.",
    technologies: ["Python", "FastAPI", "OCR", "Rule-Based Checks"],
    image: "/images/scam-shield.png",
    imageAlt:
      "Scam Shield web interface with suspicious WhatsApp or SMS message input and screenshot upload option",
    repoUrl: null,
    liveUrl: null,
    nodes: [
      {
        id: "text-in",
        label: "Message Text",
        role: "Implemented",
        detail: "Accepts pasted SMS or chat messages directly for pattern inspection.",
      },
      {
        id: "ocr-in",
        label: "Screenshot OCR",
        role: "Implemented",
        detail: "Extracts readable text from uploaded message screenshots before analysis.",
      },
      {
        id: "rules",
        label: "Rule Engine",
        role: "Implemented",
        detail: "Flags known Indian scam indicators such as suspicious urgency, fake KYC prompts, and link patterns.",
      },
      {
        id: "rag-llm",
        label: "RAG & LLM Context",
        role: "Planned",
        detail: "Planned next phase to provide retrieval-backed context; not yet implemented.",
      },
    ],
  },
];
