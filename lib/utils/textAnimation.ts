export function splitTextIntoSpans(text: string): string[] {
  return text.split('').map((char) => (char === ' ' ? '\u00A0' : char))
}

export function createLetterSpans(text: string, className: string = ''): JSX.Element[] {
  return text.split('').map((char, i) => (
    <span
      key={i}
      className={className}
      style={{ display: 'inline-block', opacity: 0 }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))
}


