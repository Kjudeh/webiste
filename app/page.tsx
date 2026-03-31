import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <footer className="border-t border-zinc-100 py-8 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} Karam Judeh</p>
          <div className="flex gap-6">
            <a href="https://linkedin.com/in/kjudeh" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-700 transition-colors">LinkedIn</a>
            <a href="https://github.com/kjudeh" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-700 transition-colors">GitHub</a>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-700 transition-colors">CV</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
