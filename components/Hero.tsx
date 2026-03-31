export default function Hero() {
  return (
    <section className="min-h-screen flex items-center section-padding pt-32">
      <div className="container-max w-full">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-zinc-400 tracking-widest uppercase mb-6">
            Amman, Jordan · Available for engagements
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900 leading-[1.05] mb-6">
            Karam Judeh
          </h1>

          <p className="text-xl md:text-2xl text-zinc-500 font-normal mb-4 leading-relaxed">
            Product Manager · Project Manager · Builder
          </p>

          <p className="text-lg text-zinc-500 leading-relaxed mb-10 max-w-2xl">
            4+ years delivering enterprise IoT platforms, AI transformation programs,
            and digital strategies for Fortune 500 companies and GCC government clients.
            I operate at the intersection of business strategy and technical execution.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-zinc-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-zinc-700 transition-colors"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="border border-zinc-200 text-zinc-700 px-6 py-3 rounded-lg font-medium hover:border-zinc-400 hover:text-zinc-900 transition-colors"
            >
              Get in Touch
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-zinc-200 text-zinc-500 px-6 py-3 rounded-lg font-medium hover:border-zinc-400 hover:text-zinc-900 transition-colors"
            >
              Download CV
            </a>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-zinc-100">
            <div>
              <p className="text-3xl font-bold text-zinc-900">4+</p>
              <p className="text-sm text-zinc-500 mt-1">Years of experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-zinc-900">15K+</p>
              <p className="text-sm text-zinc-500 mt-1">Daily transactions managed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-zinc-900">30%</p>
              <p className="text-sm text-zinc-500 mt-1">AI adoption increase</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
