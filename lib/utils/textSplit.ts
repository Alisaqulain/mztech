export function splitText(text: string): string[] {
  return text.split('').map((char, i) => (char === ' ' ? '\u00A0' : char))
}

export function createTextSpans(text: string, className: string = ''): JSX.Element[] {
  return text.split('').map((char, i) => (
    <span key={i} className={className} style={{ display: 'inline-block' }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))
}


