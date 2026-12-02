import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, type CatalogItem } from '../data/catalog';

interface QuoteModalProps {
  item: CatalogItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const OCCASIONS = [
  'Coffee break corporativo',
  'Reunião / Formação executiva',
  'Inauguração / Evento social',
  'Pausa da tarde / Partilha em família',
];

const SERVING_OPTIONS = [
  '12–20 pessoas',
  '25–40 pessoas',
  '45–70 pessoas',
  '80+ pessoas / Sob medida',
];

export function QuoteModal({ item, isOpen, onClose }: QuoteModalProps) {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [servings, setServings] = useState(SERVING_OPTIONS[0]);
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (item?.subcategory === 'Bolos de Partilha') {
      setOccasion(OCCASIONS[3]);
      setServings(SERVING_OPTIONS[0]);
    } else {
      setOccasion(OCCASIONS[0]);
      setServings(SERVING_OPTIONS[1]);
    }
    setCopied(false);
  }, [isOpen, item]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subjectName = item ? item.title : 'Coffee break personalizado';
  const messageLines = [
    `Olá, Sabores da SIEVA! Gostaria de pedir um orçamento de Coffee break para: ${subjectName}.`,
    `• Ocasião: ${occasion}`,
    `• Quantidade estimada: ${servings}`,
    eventDate ? `• Data pretendida: ${eventDate}` : null,
    notes.trim() ? `• Detalhes: ${notes.trim()}` : null,
  ].filter(Boolean);

  const fullMessage = messageLines.join('\n');
  const whatsappHref = buildWhatsAppUrl(fullMessage);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  if (item) {
    const productWhatsAppHref = buildWhatsAppUrl(
      `Olá, Sabores da SIEVA! Gostaria de informações sobre ${item.title}.`
    );

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        onClick={onClose}
      >
        <div
          className="relative grid max-h-[92vh] w-full max-w-2xl grid-cols-1 overflow-y-auto rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] shadow-2xl md:grid-cols-12"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar descrição"
            className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--color-surface-soft)] md:col-span-5">
            <img
              src={item.image}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
            <div>
              <h2
                id="quote-modal-title"
                className="pr-10 text-3xl leading-tight font-medium text-[var(--color-foreground)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.title}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted-foreground)] md:text-base">
                {item.longDescription}
              </p>
            </div>

            <div className="mt-8 border-t border-[var(--color-border)] pt-5">
              <a
                href={productWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pedir pelo WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] shadow-2xl md:grid-cols-12"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de orçamento"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left preview column */}
        <div className="flex flex-col justify-between bg-[var(--color-surface-soft)] md:col-span-5">
          <div className="flex h-full flex-col justify-between p-6">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase">
                Sabores da SIEVA · Luanda
              </p>
              <h3
                className="mt-3 text-3xl leading-tight font-medium text-[var(--color-foreground)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Coffee break à medida do seu evento.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                Indique a ocasião, o número estimado de participantes e os detalhes desejados para receber uma proposta rápida pela nossa equipa no WhatsApp.
              </p>
            </div>
            <div className="mt-6 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-muted-foreground)]">
              <p>Atendimento direto de Coffee break · Luanda</p>
              <p className="mt-1 font-medium text-[var(--color-foreground)] tabular-nums">
                +244 934 526 253
              </p>
            </div>
          </div>
        </div>

        {/* Right form column */}
        <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-7">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-gold)] uppercase">
              Pedido de Orçamento
            </p>
            <h2
              id="quote-modal-title"
              className="mt-1.5 pr-8 text-3xl leading-tight font-medium text-[var(--color-foreground)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {subjectName}
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="quote-occasion"
                  className="block text-xs font-semibold text-[var(--color-foreground)]"
                >
                  Tipo de evento
                </label>
                <select
                  id="quote-occasion"
                  value={occasion}
                  onChange={(event) => setOccasion(event.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  {OCCASIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-servings"
                    className="block text-xs font-semibold text-[var(--color-foreground)]"
                  >
                    Participantes / Fatias
                  </label>
                  <select
                    id="quote-servings"
                    value={servings}
                    onChange={(event) => setServings(event.target.value)}
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                  >
                    {SERVING_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-date"
                    className="block text-xs font-semibold text-[var(--color-foreground)]"
                  >
                    Data pretendida (opcional)
                  </label>
                  <input
                    id="quote-date"
                    type="date"
                    value={eventDate}
                    onChange={(event) => setEventDate(event.target.value)}
                    className="mt-1.5 h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-foreground)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold text-[var(--color-foreground)]"
                >
                  Preferências de sabores ou local em Luanda
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ex.: Reunião às 10h em Talatona, 2 bolos de partilha e mini doces..."
                  className="mt-1.5 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-background)] p-3 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enviar pelo WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-4 text-sm font-medium whitespace-nowrap text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copiar resumo</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
