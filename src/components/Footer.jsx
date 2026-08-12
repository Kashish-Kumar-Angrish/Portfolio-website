export default function Footer() {
  return (
    <footer className="bg-ink text-canvas/40 border-t border-white/10 py-6">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs">
        <p>© {new Date().getFullYear()} Kashish Kumar. Built with React &amp; Tailwind CSS.</p>
        <p>Gurugram, Haryana, India</p>
      </div>
    </footer>
  )
}
