// All content comes from the resume, the existing site and the repositories. Nothing is invented.

export type Kind = "Backend" | "AI" | "Full-stack" | "Infra" | "Real-time";

export type Node = { id: string; label: string; col: number; row: number; accent?: boolean };
export type Edge = [from: string, to: string, kind?: "alt" | "fail"];

export type System = {
  slug: string;
  kind: Kind;
  title: string;
  where: string;
  status: "in production" | "open source" | "shipped";
  text: string;
  tags: string[];
  stats: [string, string][];
  link?: { label: string; href: string };
  nodes: Node[];
  edges: Edge[];
};

export const systems: System[] = [
  {
    slug: "voicebot-ivr",
    kind: "Backend",
    title: "Inbound IVR integration for a voice agent",
    where: "Bajaj Finserv Health",
    status: "in production",
    text: "Eleven APIs behind one inbound IVR: OTP authentication, policy status, claims and coverage. Each call creates a Salesforce service request automatically, and calls that did not convert get a WhatsApp follow-up journey.",
    tags: ["Kafka", "Salesforce", "WhatsApp", "REST"],
    stats: [["11", "APIs in one IVR"], ["Auto", "Salesforce requests"], ["WhatsApp", "fallback journeys"]],
    nodes: [
      { id: "call", label: "Caller", col: 0, row: 1 },
      { id: "ivr", label: "IVR", col: 1, row: 1 },
      { id: "otp", label: "OTP check", col: 2, row: 1, accent: true },
      { id: "policy", label: "Policy", col: 3, row: 0 },
      { id: "claims", label: "Claims", col: 3, row: 1 },
      { id: "cover", label: "Coverage", col: 3, row: 2 },
      { id: "sf", label: "Salesforce", col: 4, row: 1 },
      { id: "wa", label: "WhatsApp", col: 4, row: 2 },
    ],
    edges: [["call", "ivr"], ["ivr", "otp"], ["otp", "policy"], ["otp", "claims"], ["otp", "cover"], ["policy", "sf"], ["claims", "sf"], ["cover", "wa", "alt"]],
  },
  {
    slug: "prompt-reducer",
    kind: "AI",
    title: "Prompt reducer",
    where: "Bajaj Finserv Health",
    status: "in production",
    text: "A two-stage reducer for voice-agent system prompts: a regex pass, then a temperature-0 LLM pass, with the result verified by the tokenizer so agent behaviour does not change.",
    tags: ["LLM", "Regex", "Tokenizer"],
    stats: [["−29.9%", "system-prompt tokens"], ["17", "agent prompts"], ["Same", "agent behaviour"]],
    nodes: [
      { id: "p", label: "Prompt", col: 0, row: 1 },
      { id: "rx", label: "Regex pass", col: 1, row: 1 },
      { id: "llm", label: "LLM pass, t=0", col: 2, row: 1, accent: true },
      { id: "tok", label: "Tokenizer check", col: 3, row: 1 },
      { id: "out", label: "Reduced prompt", col: 4, row: 1 },
    ],
    edges: [["p", "rx"], ["rx", "llm"], ["llm", "tok"], ["tok", "out"]],
  },
  {
    slug: "cdc-portal",
    kind: "Full-stack",
    title: "CDC placement portal",
    where: "Team Zemo · Acropolis Institute",
    status: "in production",
    text: "A campus placement portal. I built frontend features for students, recruiters, company drives, applications and placement workflows. It serves more than 2,500 users and earned a certificate of appreciation.",
    tags: ["React", "Tailwind CSS", "Spring Boot", "PostgreSQL"],
    stats: [["2,500+", "users"], ["Live", "cdc.acropolis.teamzemo.tech"], ["Award", "certificate of appreciation"]],
    link: { label: "Open the portal", href: "https://cdc.acropolis.teamzemo.tech/" },
    nodes: [
      { id: "st", label: "Student", col: 0, row: 0 },
      { id: "rc", label: "Recruiter", col: 0, row: 2 },
      { id: "ui", label: "React UI", col: 1, row: 1, accent: true },
      { id: "api", label: "Portal API", col: 2, row: 1 },
      { id: "dr", label: "Drives", col: 3, row: 0 },
      { id: "ap", label: "Applications", col: 3, row: 1 },
      { id: "wf", label: "Workflows", col: 3, row: 2 },
    ],
    edges: [["st", "ui"], ["rc", "ui"], ["ui", "api"], ["api", "dr"], ["api", "ap"], ["api", "wf"]],
  },
  {
    slug: "metal",
    kind: "Infra",
    title: "Metal, a load balancer and HTTP cache",
    where: "Open source · Node.js",
    status: "open source",
    text: "A small load balancer and cache for Node. Version 1 could serve one user's cached response to another. I found it, reproduced it, and shipped version 2 with regression tests and CI.",
    tags: ["Node.js", "Redis", "HTTP", "Testing"],
    stats: [["v2", "cache leak fixed"], ["36", "tests"], ["3", "Node versions in CI"]],
    link: { label: "Read the fix", href: "https://github.com/tanishqtiwari7/Metal-Core" },
    nodes: [
      { id: "c", label: "Client", col: 0, row: 1 },
      { id: "rl", label: "Rate limit", col: 1, row: 1 },
      { id: "waf", label: "WAF", col: 2, row: 1 },
      { id: "cache", label: "Cache", col: 3, row: 1, accent: true },
      { id: "lb", label: "Balancer", col: 4, row: 0 },
      { id: "up", label: "Upstreams", col: 5, row: 0 },
      { id: "hit", label: "Cached reply", col: 4, row: 2 },
    ],
    edges: [["c", "rl"], ["rl", "waf"], ["waf", "cache"], ["cache", "lb"], ["lb", "up"], ["cache", "hit", "alt"]],
  },
  {
    slug: "type-hard",
    kind: "Real-time",
    title: "Type-Hard, a multiplayer typing game",
    where: "Personal project",
    status: "shipped",
    text: "Multiplayer rooms, live typing stats and leaderboards. Players join a room over Socket.IO, the host starts the round, progress is broadcast live, and results are stored in PostgreSQL behind JWT authentication.",
    tags: ["React", "Node.js", "Socket.IO", "PostgreSQL", "JWT"],
    stats: [["Live", "multiplayer rooms"], ["JWT", "authentication"], ["Jan–Feb", "2026"]],
    link: { label: "Open the code", href: "https://github.com/tanishqtiwari7/Type-Hard" },
    nodes: [
      { id: "pl", label: "Players", col: 0, row: 1 },
      { id: "room", label: "Socket.IO room", col: 1, row: 1, accent: true },
      { id: "host", label: "Host starts", col: 2, row: 0 },
      { id: "prog", label: "Progress", col: 2, row: 1 },
      { id: "bc", label: "Broadcast", col: 3, row: 1 },
      { id: "lb", label: "Leaderboard", col: 4, row: 1 },
    ],
    edges: [["pl", "room"], ["room", "host"], ["room", "prog"], ["prog", "bc"], ["bc", "lb"], ["host", "bc"]],
  },
];

export type Stop = { when: string; year: string; title: string; where: string; text?: string; big?: boolean; here?: boolean };

export const timeline: Stop[] = [
  { when: "Dec", year: "2026", title: "Metal 2.0.0", where: "Open source", text: "Fixed a cache bug that could leak one user's response to another. Added tests and CI.", big: true },
  { when: "Jun", year: "2026", title: "Software Engineer", where: "Bajaj Finserv Health · Jun 2026", text: "Voicebot platform: inbound IVR integration, prompt reducer, WhatsApp fallback journeys, Kafka payload encryption.", big: true, here: true },
  { when: "Apr", year: "2026", title: "Metal 1.0.0", where: "Published to npm · Apr 2026" },
  { when: "Jan", year: "2026", title: "Type-Hard", where: "Multiplayer typing game · Jan 2026" },
  { when: "Dec", year: "2025", title: "CDC placement portal", where: "Team Zemo · Dec 2025 to Mar 2026", text: "Frontend features for students, recruiters, company drives and applications.", big: true },
  { when: "", year: "2023", title: "B.Tech, Computer Science", where: "Acropolis Institute of Technology and Research · 2023 to 2027", big: true },
];

export const stack = [
  "Node.js", "Express", "TypeScript", "Kafka", "Redis", "PostgreSQL", "MongoDB", "MySQL",
  "Socket.IO", "Docker", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Git", "C++",
];

export const contact = [
  { port: ":25 SMTP", name: "Email", value: "tanishqtiwari2020@gmail.com", href: "mailto:tanishqtiwari2020@gmail.com", copy: true },
  { port: ":443 HTTPS", name: "LinkedIn", value: "in/tanishq-tiwari", href: "https://www.linkedin.com/in/tanishq-tiwari-12a3a6302/" },
  { port: ":22 SSH", name: "GitHub", value: "tanishqtiwari7", href: "https://github.com/tanishqtiwari7" },
  { port: ":443 HTTPS", name: "Instagram", value: "@tanishqtiwari2025", href: "https://www.instagram.com/tanishqtiwari2025" },
  { port: ":8080 PDF", name: "Résumé", value: "Backend · Frontend", href: "/resume.pdf" },
];

export const offCall = [
  ["Sketches", "When I'm not working, I'm usually sketching."],
  ["Music", "Usually listening to music."],
  ["Ideas", "Thinking through ideas, slowly and properly."],
  ["Spectra Club", "Design lead for the departmental cultural club at AITR."],
  ["Contests", "First prize at the DBMS Project Exhibition and winner of CodeRelay."],
  ["LeetCode", "200+ problems solved."],
];
