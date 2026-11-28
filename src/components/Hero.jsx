import { useEffect, useState } from 'react'

const roles = ['MERN Stack Developer', 'React.js Enthusiast', 'BCA Final Year Student', 'Fresher, Ready to Build']

function TypedRole() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = deleting ? 35 : 65
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1200)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length - 1 === 0) {
          setDeleting(false)
          setRoleIndex((roleIndex + 1) % roles.length)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex])

  return (
    <span className="text-accent">
      {text}
      <span className="border-r-2 border-accent ml-0.5 animate-blink" />
    </span>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative bg-ink text-canvas pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* subtle grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#14B8A6 1px, transparent 1px), linear-gradient(90deg, #14B8A6 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div className="opacity-0 animate-fade-up" style={{ animationDelay: '80ms' }}>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-5">
            // portfolio.init()
          </p>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mb-5 text-white">
            Hi, I'm Kashish Kumar.
            <br />
            <span className="text-canvas/60">I build things for the web.</span>
          </h1>
          <p className="font-mono text-base sm:text-lg h-8 mb-6">
            <TypedRole />
          </p>
          <p className="text-canvas/70 max-w-md mb-9 leading-relaxed">
            A fresher developer learning and building with the MERN stack — turning
            ideas into clean, responsive, functional interfaces one component at a time.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent text-ink font-medium px-6 py-3 hover:bg-accent-dark transition-colors"
            >
              View my work
            </a>
            <a
              href="/Kashish_Kumar_Fresher_Resume.pdf"
              download
              className="rounded-full border border-canvas/30 px-6 py-3 hover:border-accent hover:text-accent transition-colors"
            >
              Download resume
            </a>
          </div>
        </div>

        <div className="opacity-0 animate-fade-up" style={{ animationDelay: '220ms' }}>
          <div className="rounded-xl bg-[#0F1A2E] border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-xs text-canvas/40">developer.js</span>
            </div>
            <pre className="font-mono text-[13px] sm:text-sm leading-7 p-6 overflow-x-auto">
              <code>
                <span className="text-canvas/50">1</span>{'  '}
                <span className="text-[#c586c0]">const</span> developer = {'{'}
                {'\n'}
                <span className="text-canvas/50">2</span>{'  '}  name:{' '}
                <span className="text-[#ce9178]">'Kashish Kumar'</span>,{'\n'}
                <span className="text-canvas/50">3</span>{'  '}  role:{' '}
                <span className="text-[#ce9178]">'MERN Stack Developer'</span>,{'\n'}
                <span className="text-canvas/50">4</span>{'  '}  status:{' '}
                <span className="text-[#ce9178]">'Open to work'</span>,{'\n'}
                <span className="text-canvas/50">5</span>{'  '}  stack: [
                <span className="text-[#ce9178]">'HTML'</span>,{' '}
                <span className="text-[#ce9178]">'CSS'</span>,{' '}
                <span className="text-[#ce9178]">'Tailwind'</span>,{'\n'}
                <span className="text-canvas/50">6</span>{'  '}          
                <span className="text-[#ce9178]">'JavaScript'</span>,{' '}
                <span className="text-[#ce9178]">'React'</span>],{'\n'}
                <span className="text-canvas/50">7</span>{'  '}  location:{' '}
                <span className="text-[#ce9178]">'Gurugram, Haryana'</span>,{'\n'}
                <span className="text-canvas/50">8</span>{'  '}  education:{' '}
                <span className="text-[#ce9178]">'BCA (Final Year)'</span>,{'\n'}
                <span className="text-canvas/50">9</span>{'  '}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
