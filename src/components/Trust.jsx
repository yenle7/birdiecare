export default function Trust() {
  return (
    <section className="bg-sand-50 px-5 md:px-8 py-12 text-center">
      <p className="font-display italic text-[17px] text-ink-2 max-w-[620px] mx-auto leading-[1.6] tracking-[-0.01em]">
        "Birdiecare doesn't replace your prenatal care &mdash; it helps you show up to it informed. Built on the latest dietary recommendations from ACOG, AAP, and the National Institutes of Health."
      </p>
      <div className="flex flex-wrap gap-3 justify-center mt-5">
        {['ACOG-aligned', 'AAP-aligned', 'NIH DRI data'].map((t) => (
          <span key={t} className="text-[11px] font-medium text-ink-2 px-[14px] py-[7px] bg-white rounded-pill border border-line tracking-[0.3px]">
            {t}
          </span>
        ))}
      </div>
    </section>
  )
}
