const roles = [
  {
    title: "Product Manager & Project Manager",
    company: "Acacus Group",
    location: "Amman, Jordan",
    period: "June 2025 – March 2026",
    current: true,
    highlights: [
      "Owned full product roadmap for Aqaba Truck Control System (TCS) — web portal, iOS/Android app, and IoT hardware integration",
      "Redesigned system UI/UX resulting in 12% reduction in support tickets",
      "Implemented route optimization logic, reducing vehicle downtime by 18%",
      "Primary client-facing PM for Abu Dhabi Ports, ASEZA, and Jordan Customs (LTRC)",
      "Platform processes 15,000+ daily truck transactions across integrated IoT and facial recognition infrastructure",
    ],
  },
  {
    title: "Senior Technology Strategy Consultant",
    company: "Vonreventlow",
    location: "Munich, Germany (Remote)",
    period: "Jan 2023 – June 2025",
    current: false,
    highlights: [
      "Led PMO function for Neom's smart city and IoT strategy workstream — milestone tracking, stakeholder reporting, cross-team coordination",
      "Developed IoT strategy for The Line (Neom) covering sensor networks, data architecture, and real-time city operations",
      "Increased AI adoption across GCC government and private sector clients by 30%",
      "Led executive AI workshops for Aramco, Nestlé, and PepsiCo Europe in partnership with Singularity University",
      "Advised on digital strategy for OmanTel and data center expansion for regional clients",
    ],
  },
  {
    title: "Founder & Product Manager",
    company: "Bubbles",
    location: "Amman, Jordan",
    period: "2024 – Present",
    current: true,
    highlights: [
      "Defined product vision, user journeys, and MVP scope from zero",
      "Built full-stack application (Flutter + React) using AI-assisted development",
      "Designed platform architecture, API integration patterns, and data flows",
      "Managing launch preparation and business incorporation",
    ],
  },
  {
    title: "Junior Technology Strategy Consultant",
    company: "Vonreventlow",
    location: "Munich, Germany (Remote)",
    period: "Sep 2021 – Dec 2022",
    current: false,
    highlights: [
      "Conducted market research and competitive analysis across AI/ML, cloud infrastructure, and emerging technology sectors",
      "Supported technical proposal development for digital transformation projects in finance, energy, and public sectors",
      "Promoted to Senior Consultant within 16 months",
    ],
  },
  {
    title: "R&D Engineering Intern",
    company: "MDEG-Digital GmbH",
    location: "Freiburg, Germany",
    period: "Apr 2020 – Oct 2020",
    current: false,
    highlights: [
      "Designed and built a custom medical device end-to-end: mechanical design, PCB design, embedded software, and validation testing",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-zinc-100">
      <div className="container-max">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <p className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-4">
              Experience
            </p>
            <h2 className="text-3xl font-bold text-zinc-900 leading-tight">
              Where I&apos;ve worked.
            </h2>
          </div>

          <div className="space-y-10">
            {roles.map((role, i) => (
              <div key={i} className="relative pl-6 border-l border-zinc-200">
                <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-zinc-400" />

                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-semibold text-zinc-900">{role.title}</h3>
                    <p className="text-sm text-zinc-500">
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-zinc-400">{role.period}</span>
                    {role.current && (
                      <span className="text-xs bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full font-medium">
                        Active
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-1.5">
                  {role.highlights.map((h, j) => (
                    <li key={j} className="text-sm text-zinc-500 flex gap-2">
                      <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-zinc-300" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
