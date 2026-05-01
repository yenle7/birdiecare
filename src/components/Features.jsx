const stroke = '#D85A30'

const Feature = ({ icon, title, desc }) => (
  <div className="bg-white rounded-2xl p-[26px] border border-line">
    <div className="w-10 h-10 rounded-[10px] bg-coral-50 flex items-center justify-center mb-4">{icon}</div>
    <h3 className="font-display text-[17px] font-medium tracking-[-0.01em] mb-[6px]">{title}</h3>
    <p className="text-[13px] text-ink-2 leading-[1.6] m-0">{desc}</p>
  </div>
)

export default function Features() {
  return (
    <section id="inside" className="bg-sand-50">
      <div className="max-w-page mx-auto px-5 md:px-8 py-16 md:py-20">
        <h2 className="h2-display text-center mb-[14px]">What's inside</h2>
        <p className="text-[16px] text-ink-2 text-center max-w-[540px] mx-auto mb-12 leading-[1.6]">
          The features pregnant moms actually ask for &mdash; without the bloat.
        </p>
        <div className="grid gap-4 max-w-[920px] mx-auto" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <Feature
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="7" fill="none" stroke={stroke} strokeWidth="1.5" />
                <path d="M10 6 V10 L13 12" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
            }
            title="8 nutrients that matter"
            desc="Folate, iron, DHA, choline, calcium, vitamin D, iodine, protein. Tracked the way OBs think about them."
          />
          <Feature
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="7" fill="none" stroke={stroke} strokeWidth="1.5" />
                <path d="M6 10 L9 13 L14 7" stroke={stroke} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
            title={`"Can I eat this?"`}
            desc="Search 200+ foods. Get a clear yes, no, or limit — with the actual reason and source."
          />
          <Feature
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20">
                <rect x="3" y="3" width="14" height="14" rx="2" fill="none" stroke={stroke} strokeWidth="1.5" />
                <path d="M3 8 H17 M8 3 V17" stroke={stroke} strokeWidth="1.5" />
              </svg>
            }
            title="Stage-aware shifts"
            desc="First trimester focuses on folate. Second on iron. Third on DHA. Birdiecare moves with you."
          />
          <Feature
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path d="M4 6 H16 M4 10 H16 M4 14 H11" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
            title="Weekly summary"
            desc="A short Sunday recap. What you nailed, what to focus on, what to add to next week's grocery run."
          />
          <Feature
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path d="M7 4 L10 2 L13 4 V16 L10 18 L7 16 Z" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            }
            title="Symptom-aware"
            desc="Nauseous today? Constipated? Birdiecare suggests foods that help — and ones to skip."
          />
          <Feature
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="7" fill="none" stroke={stroke} strokeWidth="1.5" />
                <circle cx="10" cy="10" r="2.5" fill={stroke} />
              </svg>
            }
            title="Trimester-tuned targets"
            desc="Built on ACOG, AAP, and NIH guidelines — with calorie and nutrient shifts that match each phase."
          />
        </div>
      </div>
    </section>
  )
}
