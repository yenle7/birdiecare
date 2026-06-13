import { trimesterLabel } from '../../lib/date/pregnancyWeek'

type WeekHeaderProps = {
  week: number
}

export default function WeekHeader({ week }: WeekHeaderProps) {
  const label = trimesterLabel(week)

  return (
    <header
      role="banner"
      className="flex items-center h-11 px-5 bg-sand border-b border-ink-5"
    >
      <span className="sr-only">Current pregnancy week: </span>
      <p className="text-[13px] font-sans font-medium text-coral tracking-wide">
        Week {week} · {label}
      </p>
    </header>
  )
}
