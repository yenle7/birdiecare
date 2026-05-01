function StepWeek() {
  return (
    <div className="bg-white rounded-t-[12px] -mx-1 border border-b-0 border-line p-[18px_16px_22px] min-h-[220px]">
      <div className="text-[10px] text-ink-3 mb-[6px] tracking-[0.6px]">YOU ARE IN</div>
      <div className="font-display text-[24px] font-medium text-coral-900 mb-[14px] tracking-[-0.01em]">Week 22</div>
      <div className="relative h-1 bg-sand-50 rounded-[2px] mb-[6px]">
        <div className="absolute left-0 top-0 h-full w-[55%] bg-coral-400 rounded-[2px]" />
        <div className="absolute left-[55%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[14px] h-[14px] bg-white border-2 border-coral-400 rounded-full" />
      </div>
      <div className="flex justify-between text-[10px] text-ink-3 mb-[18px]">
        <span>0</span><span>20</span><span>40</span>
      </div>
      <div className="flex gap-[6px]">
        <div className="flex-1 py-2 px-[6px] text-center bg-sand-50 rounded-[6px] text-[11px] text-ink-2">1st</div>
        <div className="flex-1 py-2 px-[6px] text-center bg-coral-50 rounded-[6px] text-[11px] text-coral-700 font-medium">2nd</div>
        <div className="flex-1 py-2 px-[6px] text-center bg-sand-50 rounded-[6px] text-[11px] text-ink-2">3rd</div>
      </div>
      <div className="mt-4 p-[11px] bg-amber-50 rounded-[6px] text-[12px] text-amber-800 leading-[1.45]">
        <strong className="text-amber-900 font-medium">This trimester:</strong> iron and choline take the lead.
      </div>
    </div>
  )
}

function StepTap() {
  const Food = ({ icon, name, meta, tapped }) => (
    <div className={`rounded-[8px] p-[10px_6px] text-center border ${tapped ? 'bg-teal-50 border-teal-200' : 'bg-white border-line'}`}>
      <div className="text-[18px] h-[22px] flex items-center justify-center mb-1">{icon}</div>
      <div className="text-[10px] font-medium">{name}</div>
      <div className={`text-[9px] mt-[2px] ${tapped ? 'text-teal-700 font-medium' : 'text-ink-3'}`}>{meta}</div>
    </div>
  )
  return (
    <div className="bg-white rounded-t-[12px] -mx-1 border border-b-0 border-line p-[18px_16px_22px] min-h-[220px]">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-[6px] text-[12px] font-medium">
          <span className="w-2 h-2 rounded-full" style={{ background: '#BA7517' }} />
          <span>Iron</span>
        </div>
        <span className="text-[10px] text-ink-3">2 of 3</span>
      </div>
      <div className="grid grid-cols-3 gap-[6px] mb-[14px]">
        <Food icon="🥬" name="Spinach" meta="tapped" tapped />
        <Food icon="🫘" name="Lentils" meta="tapped" tapped />
        <Food icon="🥩" name="Beef" meta="3 oz" />
      </div>
      <div className="text-[11px] text-ink-3 text-center p-[10px] bg-sand-50 rounded-[6px]">
        No grams, no scales. Just tap.
      </div>
    </div>
  )
}

function StepRing() {
  return (
    <div className="bg-white rounded-t-[12px] -mx-1 border border-b-0 border-line p-[18px_16px_22px] min-h-[220px]">
      <div className="flex flex-col items-center py-1">
        <div className="relative w-[120px] h-[120px] mb-4">
          <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#F1EFE8" strokeWidth="9" />
            <circle
              cx="60" cy="60" r="50" fill="none" stroke="#D85A30" strokeWidth="9"
              strokeDasharray="314" strokeDashoffset="78" strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="font-display text-[26px] font-medium text-coral-900 leading-none">6/8</div>
            <div className="text-[10px] text-coral-700 mt-[3px] tracking-[0.4px]">TODAY</div>
          </div>
        </div>
        <div className="w-full p-[11px_13px] bg-amber-50 rounded-[6px] text-[12px] text-amber-800 leading-[1.45]">
          <div className="font-medium text-amber-900 mb-[3px]">Still need: choline, iron</div>
          An omelet at dinner covers both.
        </div>
      </div>
    </div>
  )
}

const Card = ({ num, title, desc, children }) => (
  <div className="bg-sand-50 rounded-2xl pt-7 px-6 overflow-hidden">
    <span className="inline-block text-[11px] font-medium text-coral-700 bg-coral-100 px-[11px] py-1 rounded-pill mb-4 tracking-[0.5px]">{num}</span>
    <h3 className="font-display text-[20px] font-medium tracking-[-0.01em] mb-2">{title}</h3>
    <p className="text-[14px] text-ink-2 leading-[1.55] mb-6 min-h-[60px]">{desc}</p>
    {children}
  </div>
)

export default function HowItWorks() {
  return (
    <section id="how" className="bg-white">
      <div className="max-w-page mx-auto px-5 md:px-8 py-16 md:py-20">
        <h2 className="h2-display text-center mb-[14px]">How it works</h2>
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
          <Card num="STEP 03" title="See what's left" desc="A simple ring tells you if you've covered today. If not, three quick suggestions.">
            <StepRing />
          </Card>
        </div>
      </div>
    </section>
  )
}
