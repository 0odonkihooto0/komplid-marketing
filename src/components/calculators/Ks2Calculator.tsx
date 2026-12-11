'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { fmt, selectStyle } from './shared';
import { computeKs2, parseVatRate, DEFAULT_VAT_RATE, VAT_LABELS, VAT_RATES, type VatRate } from './logic';
import { ResultRow } from './ResultRow';
import { CopyLinkButton } from './CopyLinkButton';
import { useCalcUrlState, readParam } from './useCalcUrlState';

export function Ks2Calculator() {
  const [amountExVat, setAmountExVat] = useState<string>('');
  const [vatRate, setVatRate] = useState<VatRate>(DEFAULT_VAT_RATE);

  // Постоянная ссылка на расчёт: ?sum=…&vat=… (ставку по умолчанию не пишем)
  useCalcUrlState({
    onLoad: sp => {
      setAmountExVat(readParam(sp, 'sum'));
      const vat = readParam(sp, 'vat');
      const rate = parseVatRate(vat);
      if (rate !== null) setVatRate(rate);
    },
    params: {
      sum: amountExVat,
      vat: vatRate === DEFAULT_VAT_RATE ? '' : String(vatRate),
    },
  });

  const amount = parseFloat(amountExVat) || 0;
  const { vatAmount, totalInclVat } = computeKs2(amount, vatRate);
  const hasResult = amount > 0;

  function handleVatChange(e: ChangeEvent<HTMLSelectElement>) {
    const rate = parseVatRate(e.target.value);
    if (rate !== null) setVatRate(rate);
  }

  return (
    <div
      style={{
        background: 'var(--bg-elev)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        overflow: 'hidden',
        marginTop: 32,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        {/* Поля ввода */}
        <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>Данные акта КС-2</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Label htmlFor="ks2-amount">Сумма акта без НДС, ₽</Label>
            <Input
              id="ks2-amount"
              type="number"
              min={0}
              placeholder="например, 500 000"
              value={amountExVat}
              onChange={e => setAmountExVat(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Label htmlFor="ks2-vat">Ставка НДС</Label>
            <select id="ks2-vat" style={selectStyle} value={vatRate} onChange={handleVatChange}>
              {VAT_RATES.map((rate) => (
                <option key={rate} value={rate}>
                  {VAT_LABELS[rate]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Результаты */}
        <div
          style={{
            padding: 24,
            borderLeft: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>Строки акта КС-2</p>

          {!hasResult && (
            <p style={{ color: 'var(--ink-mute)', fontSize: 14 }}>
              Введите сумму акта для расчёта.
            </p>
          )}

          {hasResult && (
            <>
              <ResultRow label="Всего по акту (без НДС)" value={`${fmt(amount)} ₽`} />
              <ResultRow
                label={vatRate === 0 ? 'Без НДС' : `НДС ${vatRate}%`}
                value={vatRate === 0 ? '—' : `${fmt(vatAmount)} ₽`}
              />
              <div style={{ borderTop: '2px solid var(--border)', paddingTop: 12, marginTop: 4 }} />
              <ResultRow label="Итого к оплате (с НДС)" value={`${fmt(totalInclVat)} ₽`} large />
              {vatRate === 0 && (
                <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-mute)' }}>
                  Подрядчик освобождён от НДС — например, на УСН с доходом за прошлый год до 20 млн ₽
                  (порог 2026 года). НДС не начисляется, в акте указывается «Без НДС».
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div
        style={{
          padding: '12px 24px',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <CopyLinkButton />
      </div>
    </div>
  );
}
