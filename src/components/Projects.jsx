import Reveal from './Reveal.jsx'

const projects = [
  {
    title: 'MERN Ev-Service Application',
    description:
      'A responsive web application for electric vehicle servicing, built with React.js, Node.js, Express.js, and MongoDB, featuring interactive UI components and reusable, responsive layouts.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    repo: 'https://github.com/Kashish-Kumar-Angrish/EV-Service/tree/main/EvService',
    demo: 'https://ev-service-lemon.vercel.app',
  },
  {
    title: 'Responsive Landing Page',
    description:
      'A mobile-first landing page built with React and Tailwind CSS, focused on clean layout and smooth responsiveness across devices.',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    repo: '#',
    demo: '#',
  },
  {
    title: 'Weather App',
    description:
      'A weather lookup app that fetches live data from a public API and displays it through a simple, reactive React interface.',
    stack: ['React', 'JavaScript', 'REST API'],
    repo: '#',
    demo: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-dark mb-3">04 — Projects</p>
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink mb-3">
          Things I've built
        </h2>
        <p className="text-slate-500 mb-12 max-w-2xl">
          A few sample projects to show how I structure and ship a MERN application.
          Replace these with your own repositories and live links.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 100}>
            <div className="h-full flex flex-col rounded-xl border border-slate-200 bg-white p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 transition-all">
              <h3 className="font-display font-medium text-lg text-ink mb-2">{project.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-accent/10 text-accent-dark"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 font-mono text-xs uppercase tracking-widest">
                <a href={project.repo} className="text-ink hover:text-accent-dark transition-colors">
                  Code →
                </a>
                <a href={project.demo} className="text-ink hover:text-accent-dark transition-colors">
                  Live →
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
