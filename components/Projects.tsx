import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Projects() {
  return (
    <section id="projects" className="section-padding border-t border-zinc-100">
      <div className="container-max">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <p className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-4">
              Projects
            </p>
            <h2 className="text-3xl font-bold text-zinc-900 leading-tight">
              Selected work.
            </h2>
            <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
              Enterprise engagements and products built from the ground up.
            </p>
          </div>

          <div className="space-y-6">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group block border border-zinc-200 rounded-xl p-6 hover:border-zinc-400 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-semibold text-zinc-900 group-hover:text-zinc-700 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-500 mt-0.5">{project.client} · {project.period}</p>
                  </div>
                  <svg
                    className="w-4 h-4 text-zinc-300 group-hover:text-zinc-600 transition-colors shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <p className="text-sm text-zinc-500 leading-relaxed mb-4">{project.summary}</p>

                {/* Key results */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {project.results.map((r, i) => (
                    <div key={i} className="bg-zinc-50 rounded-lg px-3 py-2">
                      <p className="text-sm font-bold text-zinc-900">{r.metric}</p>
                      <p className="text-xs text-zinc-500 leading-tight mt-0.5">{r.description}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
