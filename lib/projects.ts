export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  client: string;
  period: string;
  tags: string[];
  summary: string;
  role: string;
  problem: string;
  approach: string[];
  results: { metric: string; description: string }[];
  tools: string[];
}

export const projects: Project[] = [
  {
    slug: "aqaba-tcs",
    title: "Aqaba Truck Control System",
    subtitle: "Enterprise IoT platform for port logistics automation",
    client: "Abu Dhabi Ports & ASEZA",
    period: "2025 – 2026",
    tags: ["IoT", "Product Management", "Project Management", "Enterprise"],
    summary:
      "End-to-end IoT platform for monitoring and automating truck logistics at Aqaba Port — handling 15,000+ daily transactions across integrated IoT, facial recognition, and multi-government API infrastructure.",
    role: "Dual role as Product Owner and client-facing Project Manager for Abu Dhabi Ports, ASEZA, and Jordan Customs (LTRC).",
    problem:
      "Abu Dhabi Ports and ASEZA needed to digitize and automate port truck logistics operations — replacing manual processes with a real-time IoT platform that integrated across multiple government agencies, logistics providers, and physical infrastructure.",
    approach: [
      "Defined product vision and scope from scratch; translated business needs into product requirements, user stories, and acceptance criteria for a 4-person dev team",
      "Owned the full product roadmap and prioritization across web portal, iOS/Android driver app, and IoT hardware integration layer",
      "Redesigned system UI/UX to align with end-user workflows (truck companies and port operators)",
      "Took over legacy system and implemented route optimization logic to reduce vehicle downtime",
      "Built and maintained project timelines, tracked milestones and dependencies across development, UAT, and deployment",
      "Coordinated API integration strategy connecting government systems with Abu Dhabi Ports and third-party logistics platforms",
      "Produced AI-assisted UI mockups to accelerate engineering delivery and reduce iteration cycles",
    ],
    results: [
      { metric: "15,000+", description: "Daily truck transactions processed" },
      { metric: "12%", description: "Reduction in support tickets after UI/UX redesign" },
      { metric: "18%", description: "Reduction in vehicle downtime from route optimization" },
      { metric: "3", description: "Government entities integrated (Abu Dhabi Ports, ASEZA, LTRC)" },
    ],
    tools: ["Jira", "Figma", "Postman", "Notion", "IoT Hardware", "Facial Recognition Systems"],
  },
  {
    slug: "neom-smart-city",
    title: "Neom Smart City & IoT Strategy",
    subtitle: "IoT and digital twin strategy for The Line",
    client: "Tonomus (Neom), KSA",
    period: "2023 – 2025",
    tags: ["Smart City", "IoT Strategy", "PMO", "Digital Twin"],
    summary:
      "Led PMO delivery and developed a comprehensive IoT and digital twin strategy for The Line — Neom's flagship smart city project — covering sensor networks, spatial computing, and real-time city data infrastructure.",
    role: "PMO lead and primary client contact for Tonomus, managing executive-level communications and delivery accountability.",
    problem:
      "Neom required a coherent IoT and data architecture strategy to underpin The Line's intelligent city operations — a project operating at unprecedented scale and complexity, with no existing playbook to follow.",
    approach: [
      "Led PMO function for Neom's smart city and IoT strategy workstream: responsible for milestone tracking, stakeholder reporting, and cross-team coordination",
      "Developed end-to-end IoT strategy covering sensor network architecture, data infrastructure, and real-time city operations",
      "Designed digital twin architecture for spatial computing and operational intelligence use cases",
      "Served as primary client contact for Tonomus, managing executive-level communications and delivery accountability",
      "Developed digital strategy for OmanTel and data center expansion strategies for regional clients",
    ],
    results: [
      { metric: "Executive", description: "Stakeholder management at C-suite and government level" },
      { metric: "Multi-year", description: "Strategy engagement spanning IoT, digital twin, and smart city domains" },
      { metric: "Regional", description: "Expanded to OmanTel digital strategy and regional data center advisory" },
      { metric: "PMO", description: "Full milestone tracking and cross-functional delivery ownership" },
    ],
    tools: ["Notion", "Jira", "Figma", "IoT Architecture", "Digital Twin Frameworks"],
  },
  {
    slug: "ai-transformation",
    title: "AI Transformation Programs",
    subtitle: "AI adoption frameworks for GCC government & enterprise",
    client: "GCC Government Entities & Financial Institutions",
    period: "2021 – 2025",
    tags: ["AI Strategy", "LLMs", "Workshop Design", "Consulting"],
    summary:
      "Designed AI capability frameworks and ran executive AI workshops for Fortune 500 companies and GCC government entities — achieving a 30% increase in AI adoption across the client portfolio.",
    role: "Strategy lead for AI capability design, executive workshop delivery, and enterprise AI adoption programs.",
    problem:
      "GCC government entities and large enterprises understood the potential of AI but lacked structured frameworks to assess organizational readiness, prioritize use cases, and build internal capability — resulting in slow or ineffective adoption.",
    approach: [
      "Designed AI capability frameworks for GCC government entities and financial institutions, assessing organizational readiness and defining implementation roadmaps",
      "Led executive AI workshops for Aramco, Nestlé, and PepsiCo Europe in partnership with Singularity University — covering Generative AI, LLMs, and enterprise adoption strategies",
      "Developed LLM implementation strategies for enterprise clients across finance, energy, and government sectors",
      "Advised on blockchain strategy for multiple early-stage startups",
      "Structured transformation programs combining executive alignment, use case prioritization, and change management",
    ],
    results: [
      { metric: "30%", description: "Increase in AI adoption across government and private sector clients" },
      { metric: "3", description: "Fortune 500 companies reached through Singularity University workshops (Aramco, Nestlé, PepsiCo Europe)" },
      { metric: "Multiple", description: "GCC government entities with implemented AI readiness frameworks" },
      { metric: "LLM", description: "Implementation strategies deployed across finance, energy, and public sectors" },
    ],
    tools: ["Workshop Design", "AI/ML Frameworks", "LLM Strategy", "Singularity University", "Change Management"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
