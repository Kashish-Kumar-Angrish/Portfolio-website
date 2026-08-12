import Reveal from './Reveal.jsx'

const timeline = [
  {
    year: 'Final Year',
    title: 'Bachelor of Computer Applications (BCA)',
    institute: 'Indra Gandhi National Open University',
    detail: 'Currently pursuing — building strong fundamentals in programming, web technologies and the MERN stack.',
    current: true,
  },
  {
    year: 'Completed',
    title: 'Senior Secondary (12th)',
    institute: 'National institute of Open Schooling (NIOS)',
    detail: 'Scored 63%.',
  },
  {
    year: 'Completed',
    title: 'Matriculation (10th)',
    institute: 'Central Board of Secondry Education (HBSE)',
    detail: 'Scored 60%.',
  },
]

export default function Education() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-dark mb-3">03 — Education</p>
        <h2 className="font-display font-semibold text-3xl sm:text-4xl text-ink mb-14">
          Academic background
        </h2>
      </Reveal>

      <div className="relative pl-8 sm:pl-10">
        <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-slate-200" />

        <div className="space-y-10">
          {timeline.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="relative">
                <span
                  className={`absolute -left-8 sm:-left-10 top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                    item.current ? 'bg-accent border-accent' : 'bg-canvas border-slate-300'
                  }`}
                />
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent-dark mb-1">
                  {item.year}
                </p>
                <h3 className="font-display font-medium text-xl text-ink">{item.title}</h3>
                <p className="text-slate-500 text-sm mb-1.5">{item.institute}</p>
                <p className="text-slate-700">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
