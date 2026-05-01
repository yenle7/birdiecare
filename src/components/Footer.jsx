import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-line px-5 md:px-8 pt-10 pb-8">
      <div className="max-w-page mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-6 border-b border-line mb-6">
          <div className="flex items-center gap-[14px]">
            <span className="text-[11px] text-ink-3 tracking-[0.5px] uppercase">From the Birdie family</span>
            <a
              href="https://birdieplay.co"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-ink px-[14px] py-2 rounded-pill border border-line bg-white transition-colors hover:border-line-2"
            >
              <Logo size={16} color="#1D9E75" />
              Birdieplay
              <span className="text-ink-3 font-normal">&mdash; activities for parents</span>
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-[14px] text-[12px] text-ink-3">
          <span>&copy; 2026 Birdie</span>
          <div className="flex gap-[22px]">
            <a href="#" className="hover:text-ink-2">Privacy</a>
            <a href="#" className="hover:text-ink-2">Terms</a>
            <a href="#" className="hover:text-ink-2">Sources</a>
            <a href="#" className="hover:text-ink-2">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
