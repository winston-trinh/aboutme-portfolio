import { hashtag, monthYear, shortDate, stripLinks } from './text'

describe('text helpers', () => {
  it('strips markdown links down to their text', () => {
    expect(stripLinks('Born in [Portland, OR](https://maps). Hi [there](#x).')).toBe('Born in Portland, OR. Hi there.')
  })

  it('turns technologies into hashtags', () => {
    expect(['AWS Lambda', 'PL/SQL', 'C++', 'React Testing Library'].map(hashtag)).toEqual([
      '#AWSLambda',
      '#PLSQL',
      '#Cpp',
      '#ReactTestingLibrary',
    ])
  })

  it('parses short and long month names the same way', () => {
    expect(monthYear('Dec 2024')).toBe(monthYear('December 2024'))
    expect(monthYear('July 2024')).toBeLessThan(monthYear('Dec 2024'))
    expect(shortDate('October 2026')).toBe('Oct 2026')
  })
})
