const Check = () => (
  <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-teal-400">
    <svg width="10" height="10" viewBox="0 0 10 10">
      <path d="M2 5 L4 7 L8 3" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

const Bar = ({ width, color }) => (
  <div className="w-20 h-1 bg-sand-50 rounded-[2px] overflow-hidden">
    <div className="h-full rounded-[2px]" style={{ width: `${width}%`, background: color }} />
  </div>
)

const NutrientRow = ({ name, meta, right, last }) => (
  <div className={`flex items-center justify-between py-[11px] ${last ? '' : 'border-b border-line'}`}>
    <div>
      <div className="text-[13px] font-medium">{name}</div>
      <div className="text-[11px] text-ink-3 mt-[2px]">{meta}</div>
    </div>
    {right}
  </div>
)

export default function Hero() {
  return (
    <section className="text-center bg-coral-50 px-5 md:px-8 pt-12 md:pt-16 pb-10 md:pb-12 relative overflow-hidden">
      <span className="inline-block text-[12px] font-medium text-coral-700 bg-coral-100 px-[14px] py-[6px] rounded-pill mb-6 tracking-[0.4px]">
        Pregnancy nutrition, simplified
      </span>
      <h1 className="h1-display max-w-[680px] mx-auto mb-5 text-ink">
        Know your baby is getting <em className="italic text-coral-400">what they need</em> &mdash; without logging every bite.
      </h1>
      <p className="text-[17px] text-ink-2 leading-[1.6] max-w-[520px] mx-auto mb-8">
        Birdiecare tracks the 8 nutrients that actually matter in pregnancy. Tap, not type. 30 seconds a day.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a href="#start" className="btn-primary">Start free for 14 days</a>
        <a href="#how" className="btn-secondary">See how it works &rarr;</a>
      </div>

      <div className="flex justify-center pt-12">
        <div className="w-[300px] bg-white border border-line-2 rounded-[32px] px-4 pt-5 pb-6 text-left">
          <div className="flex justify-between text-[11px] text-ink-3 mb-4 px-[6px]">
            <span>9:41</span>
            <span>&bull; &bull; &bull;</span>
          </div>
          <p className="text-[13px] text-ink-2 mb-[2px]">Good morning, Sarah</p>
          <p className="font-display text-[19px] font-medium tracking-[-0.01em] mb-4">Week 22 &middot; 2nd trimester</p>

          <div className="bg-coral-50 rounded-[12px] p-[14px] mb-[14px]">
            <div className="text-[11px] text-coral-700 font-medium tracking-[0.3px] mb-[6px]">TODAY'S PRIORITY</div>
            <div className="font-display text-[24px] font-medium text-coral-900 leading-[1.1]">Iron</div>
            <div className="text-[11px] text-coral-700 mt-1">2 of 3 servings &middot; spinach or lentils tonight</div>
          </div>

          <NutrientRow name="Folate" meta="Prenatal taken" right={<Check />} />
          <NutrientRow name="Iron" meta="2 of 3 servings" right={<Bar width={67} color="#EF9F27" />} />
          <NutrientRow name="Choline" meta="1 egg today" right={<Bar width={40} color="#EF9F27" />} />
          <NutrientRow name="DHA" meta="Salmon at lunch" right={<Check />} />
          <NutrientRow name="Calcium" meta="On track" right={<Bar width={85} color="#1D9E75" />} />
          <NutrientRow name="Hydration" meta="6 of 10 glasses" right={<Bar width={60} color="#378ADD" />} last />
        </div>
      </div>
    </section>
  )
}
