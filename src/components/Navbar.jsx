import { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#education', label: 'education' },
  { href: '#projects', label: 'projects' },
  { href: '#contact', label: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/90 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
        <a href="#top" className="font-mono text-sm text-canvas tracking-tight">
          <span className="text-accent">&lt;</span>KK
          <span className="text-accent">/&gt;</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-canvas/70">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-accent transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/Kashish_Kumar_Fresher_Resume.pdf"
          download
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-accent/60 px-4 py-2 text-xs font-mono uppercase tracking-widest text-accent hover:bg-accent hover:text-ink transition-colors"
        >
          Resume ↓
        </a>

        <button
          className="md:hidden text-canvas p-2"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink/97 backdrop-blur-md px-5 pb-6 pt-2">
          <ul className="flex flex-col gap-4 font-mono text-sm uppercase tracking-widest text-canvas/80">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="hover:text-accent transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/Kashish_Kumar_Fresher_Resume.pdf"
            download
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/60 px-4 py-2 text-xs font-mono uppercase tracking-widest text-accent"
          >
            Resume ↓
          </a>
        </div>
      )}
    </header>
  )
}
