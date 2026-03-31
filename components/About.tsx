export default function About() {
  return (
    <section id="about" className="section-padding border-t border-zinc-100">
      <div className="container-max">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <p className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-4">
              About
            </p>
            <h2 className="text-3xl font-bold text-zinc-900 leading-tight">
              Strategy meets execution.
            </h2>
          </div>

          <div className="space-y-5 text-zinc-600 leading-relaxed text-[1.05rem]">
            <p>
              I started as a Biomedical Engineer — designing medical devices,
              writing embedded software, and validating hardware at the bench. That
              engineering foundation gave me something most PMs don&apos;t have: I can read
              technical specs, challenge architecture decisions, and speak credibly with
              engineering teams.
            </p>
            <p>
              From there I moved into technology strategy consulting at Vonreventlow,
              where I spent four years advising Fortune 500 companies and GCC government
              entities on AI transformation, smart city strategy, and digital
              infrastructure — including leading the PMO function for Neom&apos;s IoT
              workstream and running executive AI workshops for Aramco, Nestlé, and
              PepsiCo Europe.
            </p>
            <p>
              Most recently, I served as both Product Manager and Project Manager for the
              Aqaba Truck Control System — an enterprise IoT platform built for Abu
              Dhabi Ports and ASEZA that processes 15,000+ daily truck transactions.
              I owned the full product roadmap, redesigned the UI/UX, implemented route
              optimization, and served as the primary client contact across three
              government entities.
            </p>
            <p>
              I&apos;m also a founder. I&apos;m currently building Bubbles — a full-stack product
              I&apos;m taking from zero to launch, writing PRDs, managing the backlog, and
              shipping code myself in Flutter and React.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
