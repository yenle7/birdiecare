/** Returns today's date as an ISO YYYY-MM-DD string in local time. */
export function todayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * parseDateLocal — parses a YYYY-MM-DD string as local midnight.
 * Using new Date('YYYY-MM-DD') parses as UTC, causing off-by-one errors
 * in negative-UTC timezones. This avoids that.
 */
export function parseDateLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/**
 * pregnancyWeek — computes the current gestational week from a due date.
 *
 * Convention: week 40 = due date; week 0 = conception (~38 weeks before due date,
 * but the IOM/clinical standard counts from LMP which is ~2 weeks before conception,
 * giving 40 weeks total from LMP to EDD).
 *
 * Formula: week = 40 - floor(daysUntilDue / 7)
 * - Returns 0 when daysUntilDue >= 280 (very early / conception-or-before)
 * - Returns 40 when today >= due date (at/past due)
 * - Returns > 40 for postpartum (clamped — caller should handle)
 */
export function pregnancyWeek(dueDate: Date, today: Date = new Date()): number {
  const msPerDay = 1000 * 60 * 60 * 24
  // Strip time component for consistent day-boundary math
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const dueDay = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate())
  const daysUntilDue = Math.round((dueDay.getTime() - todayDate.getTime()) / msPerDay)

  const week = 40 - Math.floor(daysUntilDue / 7)

  // Floor at 0 (before pregnancy start), no ceiling — caller decides how to handle > 40
  return Math.max(0, week)
}

/**
 * trimester — maps a gestational week to trimester 1, 2, or 3.
 * Weeks 1–13 = T1, 14–27 = T2, 28+ = T3.
 * Week 0 (pre-pregnancy / error state) returns 1 by default.
 */
export function trimester(week: number): 1 | 2 | 3 {
  if (week < 14) return 1
  if (week < 28) return 2
  return 3
}

/**
 * trimesterLabel — human-readable trimester description.
 */
export function trimesterLabel(week: number): string {
  const t = trimester(week)
  if (t === 1) return 'first trimester'
  if (t === 2) return 'second trimester'
  return 'third trimester'
}

/**
 * formatDueDateConfirmation — inline confirmation string shown on DueDateStep.
 */
export function formatDueDateConfirmation(dueDate: Date, today: Date = new Date()): string {
  const week = pregnancyWeek(dueDate, today)
  if (week > 42) {
    return 'Your due date appears to have passed — you can update this later.'
  }
  const t = trimester(week)
  const label = trimesterLabel(week)
  if (t === 1 && week >= 12) {
    return `You're in week ${week} — ${label} is almost over.`
  }
  if (t === 2 && week === 14) {
    return `You're in week ${week} — ${label} just started.`
  }
  return `You're in week ${week} · ${label}`
}
