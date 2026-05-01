import Logo from './Logo.jsx'

export default function Nav() {
  return (
    <nav className="flex items-center justify-between max-w-page mx-auto px-5 md:px-8 py-[18px]">
      <a href="/" aria-label="Birdiecare home" className="flex items-center gap-[9px] font-display font-medium text-[22px] tracking-[-0.01em] text-ink">
        <Logo />
        <span>Birdiecare</span>
      </a>
      <div className="hidden md:flex gap-7 text-[14px] text-ink-2">
        <a href="#how" className="hover:text-ink">How it works</a>
        <a href="#inside" className="hover:text-ink">What's inside</a>
        <a href="#pricing" className="hover:text-ink">Pricing</a>
      </div>
      <a href="#start" className="btn-primary-sm">Start free</a>
    </nav>
  )
}
