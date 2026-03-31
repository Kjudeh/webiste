const skillGroups = [
  {
    category: "Product Management",
    skills: [
      "Product Vision & Roadmapping",
      "User Stories & Requirements",
      "Backlog Management",
      "Agile / Scrum",
      "Sprint Planning",
      "UAT",
      "Go-to-Market",
    ],
  },
  {
    category: "Project Management",
    skills: [
      "Milestone Tracking",
      "Timeline & Budget Planning",
      "Client Reporting",
      "Stakeholder Management",
      "Cross-functional Coordination",
      "PMO",
    ],
  },
  {
    category: "Strategy & Consulting",
    skills: [
      "Digital Transformation",
      "AI/ML Strategy",
      "Innovation Frameworks",
      "Technology Assessment",
      "Workshop Design & Facilitation",
    ],
  },
  {
    category: "Technical",
    skills: [
      "IoT Systems",
      "AI/ML & LLMs",
      "API Integration",
      "System Architecture",
      "Digital Twins",
      "Flutter",
      "React",
      "Blockchain (strategy)",
    ],
  },
  {
    category: "Tools",
    skills: ["Jira", "Notion", "Figma", "Postman", "SQL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-zinc-100">
      <div className="container-max">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <p className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-4">
              Skills
            </p>
            <h2 className="text-3xl font-bold text-zinc-900 leading-tight">
              What I bring.
            </h2>
          </div>

          <div className="space-y-8">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm text-zinc-700 bg-zinc-100 px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Education & Certs */}
            <div className="pt-6 border-t border-zinc-100 space-y-4">
              <h3 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3">
                Education
              </h3>
              <div>
                <p className="text-sm font-medium text-zinc-900">BSc Biomedical Engineering</p>
                <p className="text-sm text-zinc-500">German Jordanian University · Amman, Jordan · 2020</p>
                <p className="text-xs text-zinc-400 mt-1">
                  Thesis: Correlation between EEG and Gait Analysis using Machine Learning Algorithms
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900">Exchange Year — Surgical Engineering</p>
                <p className="text-sm text-zinc-500">Hochschule Furtwangen University · Germany · 2017–2018</p>
              </div>

              <h3 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3 pt-4">
                Languages
              </h3>
              <div className="flex flex-wrap gap-4 text-sm text-zinc-600">
                <span><strong className="text-zinc-900">English</strong> — Fluent C1 (IELTS)</span>
                <span><strong className="text-zinc-900">Arabic</strong> — Native</span>
                <span><strong className="text-zinc-900">German</strong> — Intermediate B1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
