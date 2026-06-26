import { useNavigate } from 'react-router-dom'

// ── Reusable primitives ───────────────────────────────────────────────────────

function Check() {
  return (
    <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-teal">
      <svg width="10" height="10" viewBox="0 0 10 10">
        <path d="M2 5 L4 7 L8 3" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function Bar({ width, color }: { width: number; color: string }) {
  return (
    <div className="w-20 h-1 bg-ink-5 rounded-[2px] overflow-hidden">
      <div className="h-full rounded-[2px]" style={{ width: `${width}%`, background: color }} />
    </div>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────

function Nav({ onCTA }: { onCTA: () => void }) {
  return (
    <nav className="flex items-center justify-between max-w-5xl mx-auto px-5 md:px-8 py-[18px]">
      <a href="/" aria-label="Birdiecare home" className="flex items-center gap-[9px] font-display font-medium text-[22px] tracking-[-0.01em] text-ink">
        <img src="/icons/logo.png" alt="" className="w-[30px] h-[30px] object-contain" />
        <span>Birdiecare</span>
      </a>
      <div className="hidden md:flex gap-7 text-[14px] text-ink-2">
        <a href="#how" className="hover:text-ink transition-colors">How it works</a>
        <a href="#inside" className="hover:text-ink transition-colors">What's inside</a>
      </div>
      <button
        type="button"
        onClick={onCTA}
        className="h-9 px-5 rounded-pill bg-coral text-cream font-sans text-[13px] font-medium"
      >
        Start free
      </button>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function NutrientRow({ name, meta, right, last }: { name: string; meta: string; right: React.ReactNode; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-[11px] ${last ? '' : 'border-b border-ink-5'}`}>
      <div>
        <div className="text-[13px] font-medium text-ink">{name}</div>
        <div className="text-[11px] text-ink-3 mt-[2px]">{meta}</div>
      </div>
      {right}
    </div>
  )
}

function Hero({ onCTA }: { onCTA: () => void }) {
  return (
    <section className="text-center px-5 md:px-8 pt-12 md:pt-16 pb-10 md:pb-12 relative overflow-hidden" style={{ background: '#FDF1EC' }}>
      <span className="inline-block text-[12px] font-medium px-[14px] py-[6px] rounded-pill mb-6 tracking-[0.4px]" style={{ color: '#A84523', background: '#FAD9CC' }}>
        Pregnancy nutrition, simplified
      </span>
      <h1 className="font-display text-[36px] md:text-[52px] font-medium leading-[1.1] tracking-[-0.02em] max-w-[680px] mx-auto mb-5 text-ink">
        Know your baby is getting <em className="italic text-coral">what they need</em> &mdash; without logging every bite.
      </h1>
      <p className="text-[17px] text-ink-2 leading-[1.6] max-w-[520px] mx-auto mb-8">
        Birdiecare tracks the 9 nutrients that actually matter in pregnancy. Tap, not type. 30 seconds a day.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onCTA}
          className="h-14 px-8 rounded-pill bg-coral text-cream font-sans font-medium text-[15px]"
        >
          Start free →
        </button>
        <a href="#how" className="h-14 px-8 rounded-pill border border-ink-5 text-ink-2 font-sans font-medium text-[15px] flex items-center">
          See how it works →
        </a>
      </div>

      {/* Phone mockup */}
      <div className="flex justify-center pt-12">
        <div className="w-[300px] bg-white border border-ink-5 rounded-[32px] px-4 pt-5 pb-6 text-left shadow-sm">
          <div className="flex justify-between text-[11px] text-ink-3 mb-4 px-[6px]">
            <span>9:41</span>
            <span>• • •</span>
          </div>
          <p className="text-[13px] text-ink-2 mb-[2px]">Good morning, Sarah</p>
          <p className="font-display text-[19px] font-medium tracking-[-0.01em] mb-4 text-ink">Week 22 · 2nd trimester</p>

          <div className="rounded-[12px] p-[14px] mb-[14px]" style={{ background: '#FDF1EC' }}>
            <div className="text-[11px] font-medium tracking-[0.3px] mb-[6px]" style={{ color: '#A84523' }}>TODAY'S PRIORITY</div>
            <div className="font-display text-[24px] font-medium leading-[1.1] text-ink">Iron</div>
            <div className="text-[11px] mt-1" style={{ color: '#A84523' }}>2 of 3 servings · spinach or lentils tonight</div>
          </div>

          <NutrientRow name="Folate" meta="Prenatal taken" right={<Check />} />
          <NutrientRow name="Iron" meta="2 of 3 servings" right={<Bar width={67} color="#F0A830" />} />
          <NutrientRow name="Choline" meta="1 egg today" right={<Bar width={40} color="#F0A830" />} />
          <NutrientRow name="DHA" meta="Salmon at lunch" right={<Check />} />
          <NutrientRow name="Calcium" meta="On track" right={<Bar width={85} color="#3DAB8A" />} last />
        </div>
      </div>
    </section>
  )
}

// ── How it works ──────────────────────────────────────────────────────────────

function StepWeek() {
  return (
    <div className="bg-white rounded-t-[12px] -mx-1 border border-b-0 border-ink-5 p-[18px_16px_22px] min-h-[220px]">
      <div className="text-[10px] text-ink-3 mb-[6px] tracking-[0.6px]">YOU ARE IN</div>
      <div className="font-display text-[24px] font-medium text-ink mb-[14px] tracking-[-0.01em]">Week 22</div>
      <div className="relative h-1 bg-ink-5 rounded-[2px] mb-[6px]">
        <div className="absolute left-0 top-0 h-full w-[55%] bg-coral rounded-[2px]" />
        <div className="absolute left-[55%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] bg-white border-2 border-coral rounded-full" />
      </div>
      <div className="flex justify-between text-[10px] text-ink-3 mb-[18px]">
        <span>0</span><span>20</span><span>40</span>
      </div>
      <div className="flex gap-[6px]">
        <div className="flex-1 py-2 px-[6px] text-center bg-sand rounded-[6px] text-[11px] text-ink-2">1st</div>
        <div className="flex-1 py-2 px-[6px] text-center rounded-[6px] text-[11px] font-medium" style={{ background: '#FDF1EC', color: '#A84523' }}>2nd</div>
        <div className="flex-1 py-2 px-[6px] text-center bg-sand rounded-[6px] text-[11px] text-ink-2">3rd</div>
      </div>
      <div className="mt-4 p-[11px] rounded-[6px] text-[12px] leading-[1.45]" style={{ background: '#FEF3CD', color: '#7A5500' }}>
        <strong className="font-medium" style={{ color: '#5C3D00' }}>This trimester:</strong> iron and choline take the lead.
      </div>
    </div>
  )
}

function StepTap() {
  const Food = ({ icon, name, meta, tapped }: { icon: string; name: string; meta: string; tapped?: boolean }) => (
    <div className={`rounded-[8px] p-[10px_6px] text-center border ${tapped ? 'border-teal' : 'bg-white border-ink-5'}`} style={tapped ? { background: '#E8F7F2' } : {}}>
      <div className="text-[18px] h-[22px] flex items-center justify-center mb-1">{icon}</div>
      <div className="text-[10px] font-medium text-ink">{name}</div>
      <div className={`text-[9px] mt-[2px] ${tapped ? 'font-medium' : 'text-ink-3'}`} style={tapped ? { color: '#1D6B50' } : {}}>{meta}</div>
    </div>
  )
  return (
    <div className="bg-white rounded-t-[12px] -mx-1 border border-b-0 border-ink-5 p-[18px_16px_22px] min-h-[220px]">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-[6px] text-[12px] font-medium text-ink">
          <span className="w-2 h-2 rounded-full bg-amber" />
          <span>Iron</span>
        </div>
        <span className="text-[10px] text-ink-3">2 of 3</span>
      </div>
      <div className="grid grid-cols-3 gap-[6px] mb-[14px]">
        <Food icon="🥬" name="Spinach" meta="tapped" tapped />
        <Food icon="🫘" name="Lentils" meta="tapped" tapped />
        <Food icon="🥩" name="Beef" meta="3 oz" />
      </div>
      <div className="text-[11px] text-ink-3 text-center p-[10px] bg-sand rounded-[6px]">
        No grams, no scales. Just tap.
      </div>
    </div>
  )
}

function StepRing() {
  return (
    <div className="bg-white rounded-t-[12px] -mx-1 border border-b-0 border-ink-5 p-[18px_16px_22px] min-h-[220px]">
      <div className="flex flex-col items-center py-1">
        <div className="relative w-[120px] h-[120px] mb-4">
          <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#EDE8E0" strokeWidth="9" />
            <circle
              cx="60" cy="60" r="50" fill="none" stroke="#D85A30" strokeWidth="9"
              strokeDasharray="314" strokeDashoffset="78" strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="font-display text-[26px] font-medium text-ink leading-none">6/9</div>
            <div className="text-[10px] text-coral mt-[3px] tracking-[0.4px]">TODAY</div>
          </div>
        </div>
        <div className="w-full p-[11px_13px] rounded-[6px] text-[12px] leading-[1.45]" style={{ background: '#FEF3CD', color: '#7A5500' }}>
          <div className="font-medium mb-[3px]" style={{ color: '#5C3D00' }}>Still need: choline, iron</div>
          An omelet at dinner covers both.
        </div>
      </div>
    </div>
  )
}

function HowItWorks() {
  const Card = ({ num, title, desc, children }: { num: string; title: string; desc: string; children: React.ReactNode }) => (
    <div className="bg-sand rounded-2xl pt-7 px-6 overflow-hidden">
      <span className="inline-block text-[11px] font-medium px-[11px] py-1 rounded-pill mb-4 tracking-[0.5px]" style={{ color: '#A84523', background: '#FAD9CC' }}>{num}</span>
      <h3 className="font-display text-[20px] font-medium tracking-[-0.01em] mb-2 text-ink">{title}</h3>
      <p className="text-[14px] text-ink-2 leading-[1.55] mb-6 min-h-[60px]">{desc}</p>
      {children}
    </div>
  )

  return (
    <section id="how" className="bg-white">
      <div className="max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <h2 className="font-display text-[32px] md:text-[42px] font-medium tracking-[-0.02em] text-center mb-[14px] text-ink">How it works</h2>
        <p className="text-[16px] text-ink-2 text-center max-w-[540px] mx-auto mb-12 leading-[1.6]">
          Three things, every day. Each takes seconds.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px] max-w-[920px] mx-auto">
          <Card num="STEP 01" title="Tell us your week" desc="Set your due date once. Birdiecare adjusts your nutrient priorities as you progress.">
            <StepWeek />
          </Card>
          <Card num="STEP 02" title="Tap what you ate" desc="Foods are organized by the nutrient they serve. One tap = one serving credited.">
            <StepTap />
          </Card>
          <Card num="STEP 03" title="See what's left" desc="A simple ring tells you if you've covered today. If not, a few quick suggestions.">
            <StepRing />
          </Card>
        </div>
      </div>
    </section>
  )
}

// ── Features ──────────────────────────────────────────────────────────────────

const STROKE = '#D85A30'

function Features() {
  const Feature = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
    <div className="bg-white rounded-2xl p-[26px] border border-ink-5">
      <div className="w-10 h-10 rounded-[10px] flex items-center justify-center mb-4" style={{ background: '#FDF1EC' }}>{icon}</div>
      <h3 className="font-display text-[17px] font-medium tracking-[-0.01em] mb-[6px] text-ink">{title}</h3>
      <p className="text-[13px] text-ink-2 leading-[1.6] m-0">{desc}</p>
    </div>
  )

  return (
    <section id="inside" className="bg-sand">
      <div className="max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <h2 className="font-display text-[32px] md:text-[42px] font-medium tracking-[-0.02em] text-center mb-[14px] text-ink">What's inside</h2>
        <p className="text-[16px] text-ink-2 text-center max-w-[540px] mx-auto mb-12 leading-[1.6]">
          The features pregnant moms actually ask for — without the bloat.
        </p>
        <div className="grid gap-4 max-w-[920px] mx-auto" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <Feature
            icon={<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke={STROKE} strokeWidth="1.5" /><path d="M10 6 V10 L13 12" stroke={STROKE} strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>}
            title="9 nutrients that matter"
            desc="Folate, iron, DHA, choline, calcium, vitamin D, iodine, fiber, protein. Tracked the way OBs think about them."
          />
          <Feature
            icon={<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke={STROKE} strokeWidth="1.5" /><path d="M6 10 L9 13 L14 7" stroke={STROKE} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            title="One tap per serving"
            desc="No grams, no meal categories, no scales. Tap a food and one serving is credited. Takes 30 seconds."
          />
          <Feature
            icon={<svg width="20" height="20" viewBox="0 0 20 20"><rect x="3" y="3" width="14" height="14" rx="2" fill="none" stroke={STROKE} strokeWidth="1.5" /><path d="M3 8 H17 M8 3 V17" stroke={STROKE} strokeWidth="1.5" /></svg>}
            title="Stage-aware priorities"
            desc="First trimester focuses on folate. Second on iron. Third on DHA. Birdiecare moves with you."
          />
          <Feature
            icon={<svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 6 H16 M4 10 H16 M4 14 H11" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" /></svg>}
            title="Personalized targets"
            desc="Targets adapt to your weight, height, age, activity level, and diet. Vegan? Your iron target doubles."
          />
          <Feature
            icon={<svg width="20" height="20" viewBox="0 0 20 20"><path d="M7 4 L10 2 L13 4 V16 L10 18 L7 16 Z" fill="none" stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" /></svg>}
            title="Diet-aware food list"
            desc="Vegan, vegetarian, dairy-free — Birdiecare filters the food strip so you only see what's right for you."
          />
          <Feature
            icon={<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke={STROKE} strokeWidth="1.5" /><circle cx="10" cy="10" r="2.5" fill={STROKE} /></svg>}
            title="NIH-sourced targets"
            desc="Built on ACOG, AAP, and NIH ODS guidelines — with calorie and nutrient shifts that match each trimester."
          />
        </div>
      </div>
    </section>
  )
}

// ── Bottom CTA ────────────────────────────────────────────────────────────────

function BottomCTA({ onCTA }: { onCTA: () => void }) {
  return (
    <section id="start" className="text-center px-5 md:px-8 py-16 md:py-20" style={{ background: '#FDF1EC' }}>
      <h2 className="font-display text-[32px] md:text-[42px] font-medium tracking-[-0.02em] mb-[14px]" style={{ color: '#5C1F08' }}>
        Start your week 1 today
      </h2>
      <p className="text-[15px] max-w-[460px] mx-auto mb-[26px] leading-[1.6]" style={{ color: '#8B3A1D' }}>
        Whether you're trying, expecting, or somewhere in between — Birdiecare meets you where you are.
      </p>
      <button
        type="button"
        onClick={onCTA}
        className="h-14 px-8 rounded-pill bg-coral text-cream font-sans font-medium text-[15px]"
      >
        Start free →
      </button>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-white border-t border-ink-5 px-5 md:px-8 pt-10 pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 pb-6 border-b border-ink-5 mb-6">
          <div className="flex items-center gap-[14px]">
            <span className="text-[11px] text-ink-3 tracking-[0.5px] uppercase">From the Birdie family</span>
            <a
              href="https://birdieplay.co"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-ink px-[14px] py-2 rounded-pill border border-ink-5 bg-white hover:border-ink-4 transition-colors"
            >
              Birdieplay
              <span className="text-ink-3 font-normal">— activities for parents</span>
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-[14px] text-[12px] text-ink-3">
          <span>© 2026 Birdie</span>
          <div className="flex gap-[22px]">
            <a href="#" className="hover:text-ink-2 transition-colors">Privacy</a>
            <a href="#" className="hover:text-ink-2 transition-colors">Terms</a>
            <a href="#" className="hover:text-ink-2 transition-colors">Sources</a>
            <a href="#" className="hover:text-ink-2 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const navigate = useNavigate()
  const onCTA = () => navigate('/dashboard')

  return (
    <div className="min-h-dvh bg-white">
      <Nav onCTA={onCTA} />
      <Hero onCTA={onCTA} />
      <HowItWorks />
      <Features />
      <BottomCTA onCTA={onCTA} />
      <Footer />
    </div>
  )
}
