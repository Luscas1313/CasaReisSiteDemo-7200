import { useState, useEffect, useRef } from 'react';

const fotos = [
  {
    bg: 'linear-gradient(135deg, #1a2b6b 0%, #243580 100%)',
    label: 'Pisos Laminados',
    sub: 'Durafloor Carvalho Hanover',
    emoji: '🪵',
  },
  {
    bg: 'linear-gradient(135deg, #2d3748 0%, #4a5568 100%)',
    label: 'Porcelanato',
    sub: 'Biancogres — Acabamento Sofisticado',
    emoji: '🪨',
  },
  {
    bg: 'linear-gradient(135deg, #1a2b6b 0%, #1e3a5f 100%)',
    label: 'Torneiras e Metais',
    sub: 'Linha Premium Lorenzetti & Perflex',
    emoji: '🚿',
  },
  {
    bg: 'linear-gradient(135deg, #744210 0%, #92400e 100%)',
    label: 'Aquecedores Solares',
    sub: 'Instalação e Entrega Inclusos',
    emoji: '☀️',
  },
  {
    bg: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
    label: 'Impermeabilizantes',
    sub: 'Quartzolit — Versátil sem Limites',
    emoji: '💧',
  },
  {
    bg: 'linear-gradient(135deg, #312e81 0%, #4338ca 100%)',
    label: 'Iluminação LED',
    sub: 'Pendentes e Luminárias Modernas',
    emoji: '💡',
  },
  {
    bg: 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)',
    label: 'Louças Sanitárias',
    sub: 'Cubas, Pias e Vasos de Design',
    emoji: '🛁',
  },
  {
    bg: 'linear-gradient(135deg, #1a2b6b 0%, #374151 100%)',
    label: 'Revestimentos',
    sub: 'Villagres Amazonita e muito mais',
    emoji: '🎨',
  },
];

export default function Galeria() {
  const [current, setCurrent] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = fotos.length;
  const visibleCount = 3;

  const next = () => setCurrent((c) => (c + 1) % total);
  const prev = () => setCurrent((c) => (c - 1 + total) % total);

  useEffect(() => {
    autoRef.current = setInterval(next, 3500);
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, []);

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(next, 3500);
  };

  const handleNext = () => { next(); resetAuto(); };
  const handlePrev = () => { prev(); resetAuto(); };

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? handleNext() : handlePrev();
    }
  };

  return (
    <section id="galeria" className="py-24" style={{ background: 'var(--color-gray-light)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="text-sm font-700 tracking-widest uppercase mb-3 block"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-navy)' }}>
            Nosso Acervo
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-navy)', lineHeight: 1.1 }}>
            GALERIA DE{' '}
            <span style={{ color: 'var(--color-yellow)', background: 'var(--color-navy)', padding: '0 6px' }}>
              PRODUTOS
            </span>
          </h2>
          <div className="w-16 h-1 mx-auto mt-4" style={{ background: 'var(--color-yellow)' }} />
        </div>

        {/* Carousel */}
        <div
          className="relative overflow-hidden reveal"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(calc(-${current * (100 / visibleCount)}% - ${current * (16 / visibleCount)}px))` }}
          >
            {fotos.map((f, i) => {
              const isActive = i === current;
              return (
                <div
                  key={f.label}
                  className="flex-shrink-0 rounded-2xl overflow-hidden relative cursor-pointer transition-all duration-500"
                  style={{
                    width: `calc(${100 / visibleCount}% - ${(visibleCount - 1) * 16 / visibleCount}px)`,
                    minWidth: '260px',
                    height: '340px',
                    background: f.bg,
                    transform: isActive ? 'scale(1)' : 'scale(0.97)',
                    opacity: isActive ? 1 : 0.7,
                    boxShadow: isActive ? '0 20px 40px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.15)',
                  }}
                  onClick={() => { setCurrent(i); resetAuto(); }}
                >
                  {/* Pattern overlay */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0, rgba(255,255,255,0.1) 1px, transparent 0, transparent 50%)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="text-6xl mb-4">{f.emoji}</div>
                    {isActive && (
                      <div className="bg-yellow-400 text-xs font-800 px-3 py-1 rounded-full mb-3"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--color-navy)' }}>
                        ✓ TEM NA CASA REIS
                      </div>
                    )}
                    <h3 className="text-white font-900 text-xl mb-2"
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>
                      {f.label}
                    </h3>
                    <p className="text-white/70 text-sm">{f.sub}</p>
                  </div>
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'var(--color-yellow)' }} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 z-10"
            style={{ background: 'var(--color-navy)', color: 'var(--color-yellow)', border: '2px solid rgba(255,215,0,0.3)' }}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 z-10"
            style={{ background: 'var(--color-navy)', color: 'var(--color-yellow)', border: '2px solid rgba(255,215,0,0.3)' }}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {fotos.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); resetAuto(); }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? '28px' : '8px',
                height: '8px',
                background: i === current ? 'var(--color-navy)' : 'rgba(26,43,107,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
