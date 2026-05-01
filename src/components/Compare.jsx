const Item = ({ children, good }) => (
  <li className="pl-[22px] relative text-ink-2 leading-[1.8]">
    <span className={`absolute left-0 top-0 ${good ? 'text-teal-400 font-medium' : 'text-ink-3'}`}>
      {good ? '✓' : '—'}
    </span>
    {children}
  </li>
)

export default function Compare() {
  return (
    <section className="bg-white">
      <div className="max-w-page mx-auto px-5 md:px-8 py-16 md:py-20">
        <h2 className="h2-display text-center mb-[14px]">A new way to think about pregnancy nutrition</h2>
        <p className="text-[16px] text-ink-2 text-center max-w-[540px] mx-auto mb-12 leading-[1.6]">
          Most apps make you log every meal. Birdiecare just asks: did the things that matter happen today?
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[640px] mx-auto">
          <div className="bg-white rounded-2xl p-[26px] border border-line opacity-65">
            <div className="text-[11px] font-medium tracking-[0.5px] mb-[14px] lowercase text-ink-3">the typical approach</div>
            <ul className="list-none p-0 m-0 text-[14px]">
              <Item>Log every bite, every gram</Item>
              <Item>Calorie counting that triggers anxiety</Item>
              <Item>Generic "eat healthy" advice</Item>
              <Item>Same app at week 6 and week 36</Item>
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-[26px] border border-line">
            <div className="text-[11px] font-medium tracking-[0.5px] mb-[14px] lowercase text-teal-700">birdiecare</div>
            <ul className="list-none p-0 m-0 text-[14px]">
              <Item good>Tap once when you eat key foods</Item>
              <Item good>Focus on 8 nutrients, not calories</Item>
              <Item good>Stage-aware: shifts each trimester</Item>
              <Item good>30 seconds a day, that's it</Item>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
