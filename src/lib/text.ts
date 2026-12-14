const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Turn `[text](url)` into plain `text`. */
export function stripLinks(text: string): string {
  return text.replace(LINK, '$1')
}

/** 'AWS Lambda' → '#AWSLambda', 'PL/SQL' → '#PLSQL', 'C++' → '#Cpp'. */
export function hashtag(tech: string): string {
  return '#' + tech.replace(/\+/g, 'p').replace(/[^A-Za-z0-9]/g, '')
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

/** 'Dec 2024' or 'December 2024' → a sortable month number (year * 12 + month). */
export function monthYear(text: string): number {
  const [month, year] = text.trim().split(/\s+/)
  const m = MONTHS.indexOf(month.slice(0, 3).toLowerCase())
  const y = Number(year)
  if (m < 0 || !Number.isFinite(y)) throw new Error(`Unrecognized date: ${text}`)
  return y * 12 + m
}

/** 'October 2026' → 'Oct 2026'. */
export function shortDate(text: string): string {
  const [month, year] = text.trim().split(/\s+/)
  return year ? `${month.slice(0, 3)} ${year}` : text
}
