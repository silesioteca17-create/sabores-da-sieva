import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  CakeSlice,
  Instagram,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { QuoteModal } from './components/QuoteModal';
import {
  buildWhatsAppUrl,
  CATALOG_ITEMS,
  COFFEE_BREAK_PILLARS,
  CONTACT_INFO,
  type CatalogItem,
  type ProductCategory,
} from './data/catalog';

type CategoryFilter = 'Todos os produtos' | ProductCategory;
type NavKey = 'inicio' | 'catalogo' | 'coffee-break' | 'contactos';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'Todos os produtos', label: 'Todos os produtos' },
  { id: 'Coffee break', label: 'Coffee break' },
  { id: 'Pastelaria', label: 'Pastelaria' },
  { id: 'Bolos', label: 'Bolos' },
];

const SECTION_COPY: Record<CategoryFilter, { eyebrow: string; heading: string }> = {
  'Todos os produtos': {
    eyebrow: 'Catálogo geral · Todos os produtos',
    heading: 'Todas as criações da casa.',
  },
  'Coffee break': {
    eyebrow: 'Categoria · Coffee break',
    heading: 'Escolha o que vai à mesa.',
  },
  Pastelaria: {
    eyebrow: 'Categoria · Pastelaria',
    heading: 'Frescos todos os dias.',
  },
  Bolos: {
    eyebrow: 'Categoria · Bolos',
    heading: 'Bolos para cada celebração.',
  },
};

function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  priority?: boolean;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#f6f1e6] via-[#ede3cf] to-[#e2d3b5] p-6 text-center text-[#3a2f22]"
        role="img"
        aria-label={alt}
      >
        <CakeSlice className="h-8 w-8 text-[#9a7228]" aria-hidden="true" />
        <span
          className="text-xl font-medium"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('Todos os produtos');
  const [activeNav, setActiveNav] = useState<NavKey>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const filteredItems =
    activeFilter === 'Todos os produtos'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeFilter);

  const openQuoteModal = (item: CatalogItem | null) => {
    setSelectedItem(item);
    setIsQuoteOpen(true);
    setMobileMenuOpen(false);
  };

  const countByFilter = (option: CategoryFilter) =>
    option === 'Todos os produtos'
      ? CATALOG_ITEMS.length
      : CATALOG_ITEMS.filter((item) => item.category === option).length;

  const navigateToSection = (
    navKey: NavKey,
    targetId: string,
    filter?: CategoryFilter
  ) => {
    setActiveNav(navKey);
    if (filter) {
      setActiveFilter(filter);
    }
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      element.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div
      id="inicio"
      className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]"
    >
      {/* Top utility strip */}
      <div className="bg-[var(--color-primary)] text-white">
        <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-4 px-6 text-xs font-medium md:px-10">
          <span className="truncate">Confeitaria profissional · Luanda</span>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Visite o Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Sticky 3-zone header */}
      <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-[4.25rem] max-w-7xl items-center justify-between gap-8 px-6 md:min-h-[5rem] md:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => navigateToSection('inicio', 'inicio')}
            aria-label="Sabores da SIEVA, início"
            className="shrink-0 cursor-pointer text-left text-2xl font-semibold tracking-tight whitespace-nowrap text-[var(--color-foreground)] transition-colors hover:text-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] md:text-[1.75rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Sabores da SIEVA
          </button>

          {/* Zone 2: Interactive single-line nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-medium md:flex"
          >
            <button
              type="button"
              onClick={() =>
                navigateToSection('catalogo', 'catalogo', 'Todos os produtos')
              }
              className={`shrink-0 cursor-pointer whitespace-nowrap underline-offset-8 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] ${
                activeNav === 'catalogo'
                  ? 'font-semibold text-[var(--color-foreground)] underline decoration-[var(--color-gold)] decoration-2'
                  : 'text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] hover:underline'
              }`}
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() =>
                navigateToSection('coffee-break', 'catalogo', 'Coffee break')
              }
              className={`shrink-0 cursor-pointer whitespace-nowrap underline-offset-8 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] ${
                activeNav === 'coffee-break'
                  ? 'font-semibold text-[var(--color-foreground)] underline decoration-[var(--color-gold)] decoration-2'
                  : 'text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] hover:underline'
              }`}
            >
              Coffee break
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('contactos', 'encomendas')}
              className={`shrink-0 cursor-pointer whitespace-nowrap underline-offset-8 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] ${
                activeNav === 'contactos'
                  ? 'font-semibold text-[var(--color-foreground)] underline decoration-[var(--color-gold)] decoration-2'
                  : 'text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] hover:underline'
              }`}
            >
              Contactos
            </button>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 whitespace-nowrap text-[var(--color-muted-foreground)] underline-offset-8 transition-colors hover:text-[var(--color-foreground)] hover:underline"
            >
              Instagram
            </a>
          </nav>

          {/* Zone 3: Primary action (+ mobile menu toggle on small screens) */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => openQuoteModal(null)}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-4 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] md:px-5 md:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Pedir orçamento</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-secondary)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegação móvel"
            className="border-t border-[var(--color-border)] bg-[var(--color-background)] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2 text-sm font-medium">
              <button
                type="button"
                onClick={() =>
                  navigateToSection('catalogo', 'catalogo', 'Todos os produtos')
                }
                className="flex h-11 cursor-pointer items-center justify-between rounded-md px-3 text-left text-[var(--color-foreground)] hover:bg-[var(--color-secondary)]"
              >
                <span>Catálogo</span>
                <span className="text-xs text-[var(--color-muted-foreground)]">
                  Todos os produtos
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateToSection('coffee-break', 'catalogo', 'Coffee break')
                }
                className="flex h-11 cursor-pointer items-center justify-between rounded-md px-3 text-left text-[var(--color-foreground)] hover:bg-[var(--color-secondary)]"
              >
                <span>Coffee break</span>
                <span className="text-xs text-[var(--color-muted-foreground)]">
                  Mesas & Partilha
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('contactos', 'encomendas')}
                className="flex h-11 cursor-pointer items-center rounded-md px-3 text-left text-[var(--color-foreground)] hover:bg-[var(--color-secondary)]"
              >
                Contactos
              </button>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center justify-between rounded-md px-3 text-[var(--color-foreground)] hover:bg-[var(--color-secondary)]"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero / Intro section */}
        <section id="coffee-break" className="text-white">
          {/* Full-bleed editorial portrait showcase */}
          <figure className="relative flex h-[clamp(20rem,46vw,34rem)] w-full items-center justify-center overflow-hidden bg-[#0a0a0d]">
            <ResilientImage
              src={CONTACT_INFO.heroImage}
              alt={CONTACT_INFO.heroImageAlt}
              fallbackTitle="Sabores da SIEVA"
              priority
              className="block h-full w-auto max-w-full object-contain object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent md:bg-gradient-to-r md:from-black/55 md:via-transparent md:to-transparent"
              aria-hidden="true"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto max-w-7xl px-6 pb-6 md:px-10 md:pb-10">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xs md:max-w-sm"
              >
                <p className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.2em] text-[#e8c67a] uppercase">
                  <motion.span
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="h-px w-6 origin-left bg-[#e8c67a]"
                    aria-hidden="true"
                  />
                  <span>A nossa assinatura</span>
                </p>
                <p
                  className="mt-1.5 text-2xl leading-tight font-medium text-white drop-shadow-sm md:text-4xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <em className="font-normal italic">Feito com amor</em>
                </p>
              </motion.div>
            </figcaption>
          </figure>

          {/* Editorial copy block with fast-loading coffee video background */}
          <div className="relative overflow-hidden bg-[#1a130c]">
            {/* Instant poster image for zero-latency first frame */}
            <img
              src="/assets/aistudio/coffee-break-bg-poster.jpg"
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Fast-start muted looping background video */}
            {!prefersReducedMotion && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/assets/aistudio/coffee-break-bg-poster.jpg"
                onCanPlay={() => setVideoReady(true)}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <source
                  src="/assets/aistudio/coffee-break-bg-fast.mp4"
                  type="video/mp4"
                />
                <source
                  src="/assets/aistudio/da_vida_nessa_imagem_f6baacae_f6aafba3.mp4"
                  type="video/mp4"
                />
              </video>
            )}

            {/* Measured contrast scrim so white typography stays crisp over coffee splash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140f0a]/90 via-[#140f0a]/68 to-[#140f0a]/30"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-20">
              <div className="max-w-3xl">
                <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-white/90 uppercase">
                  <span className="h-px w-7 bg-current" aria-hidden="true" />
                  <span>Sabores da SIEVA · Luanda</span>
                </p>

                <h1
                  className="mt-4 text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.98] font-medium text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Coffee break com{' '}
                  <em className="font-normal italic text-white">a nossa assinatura.</em>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
                  Confeitaria artesanal pensada para acolher reuniões, celebrações e momentos de partilha em Luanda.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => openQuoteModal(null)}
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-7 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Pedir orçamento</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigateToSection('catalogo', 'catalogo', 'Todos os produtos')
                    }
                    className="inline-flex h-11 cursor-pointer items-center gap-2 text-sm font-semibold whitespace-nowrap text-white underline-offset-4 transition-opacity hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span>Ver todos os produtos</span>
                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog section */}
        <section
          id="catalogo"
          className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[var(--color-gold)] uppercase">
                {SECTION_COPY[activeFilter].eyebrow}
              </p>
              <h2
                className="mt-2 text-3xl leading-tight font-medium text-[var(--color-foreground)] md:text-[2.75rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {SECTION_COPY[activeFilter].heading}
              </h2>
            </div>
            <p className="text-sm font-medium text-[var(--color-muted-foreground)]">
              Valores sob consulta · Preparação sob encomenda
            </p>
          </div>

          {/* Interactive category tabs */}
          <div
            role="group"
            aria-label="Filtrar produtos por categoria"
            className="mt-7 mb-8 inline-flex flex-wrap items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] ${
                    isSelected
                      ? 'bg-[var(--color-primary)] text-white shadow-xs'
                      : 'text-[var(--color-muted-foreground)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-foreground)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums opacity-80">
                    ({countByFilter(tab.id)})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Product Gallery */}
          <div
            aria-live="polite"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            {filteredItems.map((item) => {
              const directWhatsAppHref = buildWhatsAppUrl(
                `Olá, Sabores da SIEVA! Gostaria de informações sobre ${item.title}.`
              );

              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-card)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => openQuoteModal(item)}
                    aria-label={`Ver descrição de ${item.title}`}
                    className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[var(--color-surface-soft)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-muted-foreground)]">
                        <span className="font-semibold tracking-wider text-[var(--color-gold)] uppercase">
                          {item.subcategory
                            ? `${item.category} · ${item.subcategory}`
                            : item.category}
                        </span>
                        <span className="tabular-nums">{item.priceLabel}</span>
                      </div>

                      <h3
                        className="mt-2 text-2xl leading-tight font-semibold text-[var(--color-foreground)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                      <button
                        type="button"
                        onClick={() => openQuoteModal(item)}
                        className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-[var(--color-secondary)] px-3.5 text-xs font-semibold whitespace-nowrap text-[var(--color-secondary-foreground)] transition-colors hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                      >
                        Ver descrição
                      </button>

                      <a
                        href={directWhatsAppHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1 text-xs font-semibold whitespace-nowrap text-[var(--color-gold)] underline-offset-4 transition-colors hover:text-[var(--color-foreground)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                      >
                        <span>WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Editorial Coffee Break Service Highlights */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-12 md:grid-cols-3">
            {COFFEE_BREAK_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2">
                <p
                  className="text-xl font-semibold text-[var(--color-gold)] tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {pillar.index}
                </p>
                <h3
                  className="text-2xl leading-snug font-medium text-[var(--color-foreground)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Order / Contact band */}
        <section
          id="encomendas"
          className="relative overflow-hidden bg-[#1a130c] text-white"
        >
          <img
            src="/assets/aistudio/snapinsta-1796224377703_0a04c8ad.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#140f0a]/88 via-[#140f0a]/72 to-[#140f0a]/48"
          />

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-10 md:py-20">
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.16em] text-white/90 uppercase">
                Encomendas · Luanda
              </p>
              <h2
                className="mt-3 text-3xl leading-[1.04] font-medium text-white md:text-[3rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                O próximo momento especial começa aqui.
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-white/90">
                Fale connosco para consultar disponibilidade e receber um orçamento de coffee break.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Olá, Sabores da SIEVA! Gostaria de fazer uma encomenda de coffee break.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-7 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Falar pelo WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => openQuoteModal(null)}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-md border border-white/45 bg-black/25 px-5 text-sm font-semibold whitespace-nowrap text-white backdrop-blur-xs transition-colors hover:bg-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Configurar orçamento
                </button>
              </div>

              <div
                aria-label="Contactos telefónicos"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-white tabular-nums"
              >
                {CONTACT_INFO.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap underline-offset-4 hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{phone.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface-soft)]">
        <div className="mx-auto flex min-h-[5.5rem] max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-[var(--color-muted-foreground)] md:px-10">
          <button
            type="button"
            onClick={() => navigateToSection('inicio', 'inicio')}
            className="cursor-pointer text-xl font-medium text-[var(--color-foreground)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Sabores da <strong className="font-semibold">SIEVA</strong>
          </button>

          <span>Confeitaria profissional · Luanda, Angola</span>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[var(--color-gold)] underline-offset-4 hover:text-[var(--color-foreground)] hover:underline"
          >
            <span>Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <QuoteModal
        item={selectedItem}
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </div>
  );
}
