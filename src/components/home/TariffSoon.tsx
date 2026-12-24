/**
 * Строка «Скоро» в карточке тарифа — то, чего в приложении ещё нет.
 *
 * Стоит под списком работающего, отделена пунктиром и набрана без галочек:
 * посетитель не должен принять обещанное за включённое (CLAUDE.md §21).
 */
export function TariffSoon({ items }: { items: readonly string[] }) {
  return (
    <div
      style={{
        margin: '-8px 0 22px',
        paddingTop: 12,
        borderTop: '1px dashed var(--line2)',
        display: 'grid',
        gap: 8,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--t5)',
        }}
      >
        Скоро
      </span>
      {items.map((item) => (
        <div
          key={item}
          style={{
            display: 'flex',
            gap: 11,
            alignItems: 'flex-start',
            fontSize: 13,
            lineHeight: 1.45,
            color: 'var(--t4)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              flex: 'none',
              marginTop: 3,
              width: 14,
              height: 14,
              borderRadius: '50%',
              border: '1px dashed var(--line3)',
            }}
          />
          {item}
        </div>
      ))}
    </div>
  );
}
