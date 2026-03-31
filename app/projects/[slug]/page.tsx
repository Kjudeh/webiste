import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, getProjectBySlug } from "@/lib/projects";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — Karam Judeh`,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <main className="pt-24 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-700 transition-colors mb-10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All Projects
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-bold text-zinc-900 leading-tight mb-2">
            {project.title}
          </h1>
          <p className="text-xl text-zinc-500">{project.subtitle}</p>
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-zinc-400">
            <span>{project.client}</span>
            <span>·</span>
            <span>{project.period}</span>
          </div>
        </div>

        {/* Key Results */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12 p-6 bg-zinc-50 rounded-xl">
          {project.results.map((r, i) => (
            <div key={i}>
              <p className="text-2xl font-bold text-zinc-900">{r.metric}</p>
              <p className="text-xs text-zinc-500 mt-1 leading-tight">{r.description}</p>
            </div>
          ))}
        </div>

        {/* Role */}
        <div className="mb-10">
          <h2 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3">
            My Role
          </h2>
          <p className="text-zinc-600 leading-relaxed">{project.role}</p>
        </div>

        {/* Problem */}
        <div className="mb-10">
          <h2 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3">
            The Problem
          </h2>
          <p className="text-zinc-600 leading-relaxed">{project.problem}</p>
        </div>

        {/* Approach */}
        <div className="mb-10">
          <h2 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3">
            Approach
          </h2>
          <ul className="space-y-3">
            {project.approach.map((item, i) => (
              <li key={i} className="flex gap-3 text-zinc-600">
                <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-zinc-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Tools */}
        <div className="mb-12">
          <h2 className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-3">
            Tools & Methods
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span key={tool} className="text-sm text-zinc-700 bg-zinc-100 px-3 py-1.5 rounded-lg">
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-zinc-100 pt-10 flex flex-wrap gap-4">
          <Link
            href="/#contact"
            className="bg-zinc-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-zinc-700 transition-colors text-sm"
          >
            Get in Touch
          </Link>
          <Link
            href="/#projects"
            className="border border-zinc-200 text-zinc-700 px-6 py-3 rounded-lg font-medium hover:border-zinc-400 transition-colors text-sm"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
