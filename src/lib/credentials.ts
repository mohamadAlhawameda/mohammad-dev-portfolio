export type CredentialImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** The headline certification, shown in the hero and at the top of Credentials. */
export const featuredCredential = {
  name: "Claude Certified Architect",
  level: "Foundations",
  code: "CCAR-F",
  issuer: "Anthropic",
  issued: "Nov 28, 2026",
  issuedISO: "2026-11-28",
  expires: "Nov 28, 2027",
  verifyUrl:
    "https://www.credly.com/badges/b6258e16-80cf-4688-9d75-73f472e2b075",
  summary:
    "Anthropic's certification for engineers who architect production applications on Claude. It backs the AI work I do every day: agents, tool use, MCP integrations and evaluated, reliable LLM features.",
  skills: [
    "AI agents & tool use",
    "Model Context Protocol",
    "Prompt & context engineering",
    "RAG",
    "LLM evaluation",
    "Claude API",
  ],
  image: {
    src: "/claude-certificate.jpg",
    alt: "Anthropic certificate: Claude Certified Architect – Foundations, issued to Mohammad Al Hawamdeh on November 28, 2026, expiring November 28, 2027",
    width: 1908,
    height: 1471,
  } satisfies CredentialImage,
};

export type Credential = {
  kind: "Certificate" | "Degree" | "Diploma" | "Honour" | "Recognition";
  title: string;
  issuer: string;
  date: string;
  note?: string;
  image?: CredentialImage;
};

/** Everything else, in the order it should read. */
export const credentials: Credential[] = [
  {
    kind: "Degree",
    title: "Bachelor of Software Engineering Technology",
    issuer: "McMaster University",
    date: "Aug 2026",
    note: "Data structures & algorithms, software architecture, cloud computing, AI, computer security.",
  },
  {
    kind: "Diploma",
    title: "Advanced Diploma, Computer Programming & Analysis",
    issuer: "Humber Polytechnic",
    date: "Apr 2024",
    note: "Graduated with Honours.",
  },
  {
    kind: "Honour",
    title: "Dean's Honour List, all six semesters",
    issuer: "Humber Polytechnic",
    date: "2021 – 2024",
  },
  {
    kind: "Certificate",
    title: "Business Management",
    issuer: "Mohawk College",
    date: "Nov 2026",
    image: {
      src: "/mohawk-certificate.jpg",
      alt: "Mohawk College Business Management certificate awarded to Mohammad Alhawamdeh, November 19, 2026",
      width: 2000,
      height: 1591,
    },
  },
  {
    kind: "Recognition",
    title: "Ontario Skills Competition, Coding",
    issuer: "Skills Ontario",
    date: "Participant",
    note: "Solved programming challenges alongside technical students from across Ontario.",
    image: {
      src: "/comp.png",
      alt: "Ontario Skills Competition certificate of participation",
      width: 1925,
      height: 1487,
    },
  },
];
