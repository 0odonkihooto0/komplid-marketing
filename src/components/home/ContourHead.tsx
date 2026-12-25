/**
 * Заголовок контура: подпись, пояснение и черта на всю оставшуюся ширину.
 * На телефоне пояснение уходит под подпись — рядом с ней оно сжималось
 * в столбик по два слова.
 */
export function ContourHead({ title, hint }: { title: string; hint: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        gap: '6px 14px',
        margin: '0 0 14px',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--t2)',
          flex: 'none',
        }}
      >
        {title}
      </span>
      <span style={{ fontSize: 12.5, color: 'var(--t4)' }}>{hint}</span>
      <span style={{ flex: 1, minWidth: 24, height: 1, background: 'var(--line)' }} />
    </div>
  );
}
