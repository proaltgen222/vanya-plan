import { useState } from 'react';
import { Ban, Check, Copy, ShoppingBasket } from 'lucide-react';
import { PROTEIN_STOCK, SOS_PHRASES } from '../data/planData';

interface PhrasesTabProps {
  proteinStockIds: string[];
  onToggleProtein: (id: string) => void;
}

export function PhrasesTab({ proteinStockIds, onToggleProtein }: PhrasesTabProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard might be restricted in some webviews
    }
  }

  return (
    <div className="space-y-4">
      <section className="px-1 pt-2 pb-1">
        <h1 className="text-[28px] font-bold tracking-tight">Фразы и запас</h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          Что сказать в сложный момент и что держать дома от вечерних срывов
        </p>
      </section>

      <div className="space-y-3">
        {SOS_PHRASES.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div key={item.id} className="oneui-card space-y-3 p-5">
              <div className="text-sm font-semibold leading-snug">{item.situation}</div>

              <div
                className="flex items-start gap-2 rounded-2xl px-3.5 py-2.5 text-xs"
                style={{ backgroundColor: 'var(--coral-soft)', color: 'var(--coral)' }}
              >
                <Ban className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  <strong>Не говорить:</strong> {item.dontSay}
                </span>
              </div>

              <div
                className="rounded-2xl p-3.5 text-sm leading-relaxed"
                style={{ backgroundColor: 'var(--surface-2)' }}
              >
                «{item.phrase}»
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs leading-snug" style={{ color: 'var(--muted)' }}>
                  {item.why}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.phrase)}
                  className="flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition active:scale-95"
                  style={{
                    backgroundColor: isCopied ? 'var(--mint-soft)' : 'var(--accent-soft)',
                    color: isCopied ? 'var(--mint)' : 'var(--accent)',
                  }}
                >
                  {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{isCopied ? 'Скопировано' : 'Копировать'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <section className="oneui-card space-y-3 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBasket className="h-4 w-4" style={{ color: 'var(--mint)' }} />
            <h2 className="text-base font-semibold">Белковый запас дома</h2>
          </div>
          <span className="text-xs font-semibold" style={{ color: 'var(--mint)' }}>
            {proteinStockIds.length} / {PROTEIN_STOCK.length}
          </span>
        </div>

        <div className="space-y-2">
          {PROTEIN_STOCK.map((p) => {
            const checked = proteinStockIds.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onToggleProtein(p.id)}
                className="flex w-full items-start gap-3 rounded-2xl p-3 text-left transition active:scale-[0.99]"
                style={{
                  backgroundColor: checked ? 'var(--mint-soft)' : 'var(--surface-2)',
                }}
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                  style={{
                    backgroundColor: checked ? 'var(--mint)' : 'transparent',
                    borderColor: checked ? 'var(--mint)' : 'var(--muted)',
                  }}
                >
                  {checked && <Check className="h-3.5 w-3.5 text-black" strokeWidth={3} />}
                </span>
                <div>
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>
                    {p.useCase}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
