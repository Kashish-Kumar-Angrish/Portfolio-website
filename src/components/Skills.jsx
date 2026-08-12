import Reveal from './Reveal.jsx'

const groups = [
  {
    title: 'Languages & Markup',
    tag: 'foundation',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
  },
  {
    title: 'Frontend',
    tag: 'client',
    items: ['React.js', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    title: 'Backend & Database',
    tag: 'server — learning',
    items: ['Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'Tools & Workflow',
    tag: 'daily use',
    items: ['Git & GitHub', 'VS Code', 'Postman', 'npm'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-ink text-canvas py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-3">02 — Skills</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-12">
            Technologies I work with
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 90}>
              <div className="h-full rounded-xl border border-white/10 bg-white/5 p-6 hover:border-accent/40 transition-colors">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="font-display font-medium text-lg">{group.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-canvas/40">
                    {group.tag}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-3 py-1.5 rounded-full border border-accent/30 text-accent/90 bg-accent/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
