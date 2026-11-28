import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-canvas py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-3">05 — Contact</p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-6">
            Let's build something together
          </h2>
          <p className="text-canvas/70 leading-relaxed max-w-md mb-8">
            I'm currently looking for a fresher / entry-level opportunity as a full
            stack developer. Feel free to reach out — I'd love to talk.
          </p>

          <a
            href="/Kashish_Kumar_Fresher_Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full bg-accent text-ink font-medium px-6 py-3 hover:bg-accent-dark transition-colors"
          >
            Download my resume
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-xl border border-white/10 bg-white/5 p-7 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-canvas/40 mb-1">Email</p>
              <a href="mailto:kashishkumarverma265@gmail.com" className="hover:text-accent transition-colors">
                kashishkumarverma265@gmail.com
              </a>
              <p className="text-xs text-canvas/40 mt-1">real email address</p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-canvas/40 mb-1">Phone</p>
              <a href="tel:+917303782003" className="hover:text-accent transition-colors">
                +91 73037 82003
              </a>
              <p className="text-xs text-canvas/40 mt-1">Replace with your real phone number</p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-canvas/40 mb-1">Address</p>
              <p className="leading-relaxed">
                Shivpuri, Gurugram, New Railway Road,
                <br />
                Near Aryan Hospital,
                <br />
                Gurgaon, Haryana – 122001
              </p>
            </div>

            <div className="flex gap-4 pt-2 font-mono text-xs uppercase tracking-widest">
              <a href="https://github.com/Kashish-Kumar-Angrish" className="hover:text-accent transition-colors">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/kashish-kumar-verma-694607313?" className="hover:text-accent transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
