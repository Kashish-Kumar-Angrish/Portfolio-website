import Reveal from './Reveal.jsx'

const facts = [
  { label: 'Based in', value: 'Gurugram, Haryana' },
  { label: 'Studying', value: 'BCA — Final Year' },
  { label: 'Focus', value: 'MERN Stack Development' },
  { label: 'Status', value: 'Open to opportunities' },
]

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-dark mb-3">01 — About</p>
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink mb-8">
          A little about me
        </h2>
      </Reveal>

      <div className="grid lg:grid-cols-3 gap-12">
        <Reveal className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-slate-700 mb-5">
            I'm Kashish Kumar, a final-year BCA student and an aspiring full stack
            developer with a focus on the{' '}
            <span className="text-ink font-medium">MERN stack</span> — MongoDB,
            Express.js, React.js and Node.js. I enjoy turning designs into clean,
            responsive interfaces and learning how the frontend and backend come
            together to build real, working products.
          </p>
          <p className="text-lg leading-relaxed text-slate-700">
            As a fresher, I'm focused on writing readable code, building solid
            fundamentals in JavaScript and React, and picking up best practices
            through hands-on projects. I'm actively looking for an opportunity to
            learn from a real-world team and contribute as a full stack developer.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-2 gap-4">
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-slate-200 bg-white p-4 hover:border-accent/50 hover:shadow-md transition-all"
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-1">
                  {f.label}
                </p>
                <p className="font-medium text-ink text-sm">{f.value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
