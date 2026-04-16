import { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section
      id="hero"
      className="hero-pattern relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-5">
        <div className="w-full h-full border-[60px] border-yellow-400 rounded-full translate-x-1/3 -translate-y-1/3" />
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-5">
        <div className="w-full h-full border-[40px] border-yellow-400 rounded-full -translate-x-1/3 translate-y-1/3" />
      </div>
      {/* Yellow accent bar */}
      <div className="absolute left-0 top-1/4 w-1.5 h-48 bg-yellow-400 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div
              className={`inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-2 mb-6 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
              <span className="text-yellow-400 text-sm font-700 tracking-widest uppercase" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                Desde 1993 — Formiga, MG
              </span>
            </div>

            <h1
              className={`text-white mb-4 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 1.05 }}
            >
              TUDO PARA SUA{' '}
              <span style={{ color: 'var(--color-yellow)' }}>CONSTRUÇÃO</span>
              {', '}
              <br className="hidden sm:block" />
              REFORMA E{' '}
              <span style={{ color: 'var(--color-yellow)' }}>DECORAÇÃO</span>
            </h1>

            <p
              className={`text-white/75 text-lg mb-8 max-w-lg leading-relaxed transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Há mais de 30 anos sendo referência em materiais de construção em Formiga e região.
              Qualidade, variedade e atendimento que fazem a diferença.
            </p>

            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <a
                href="https://wa.me/5537998425206"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-yellow px-8 py-4 rounded text-lg flex items-center gap-3"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chama no Zap
              </a>
              <a
                href="#produtos"
                className="btn-outline-yellow px-8 py-4 rounded text-lg"
              >
                Ver Produtos
              </a>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10 transition-all duration-700 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              {[
                { number: '+30', label: 'Anos de experiência' },
                { number: '4,5★', label: '416 avaliações Google' },
                { number: '100%', label: 'Comprometimento' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-yellow-400 text-3xl font-900" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>
                    {s.number}
                  </div>
                  <div className="text-white/60 text-xs mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div
            className={`hidden lg:flex justify-end transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
          >
            <div className="relative">
              <div className="w-80 h-96 rounded-2xl overflow-hidden relative"
                style={{ background: 'linear-gradient(135deg, #243580 0%, #0F1B4C 100%)' }}>
                {/* Decorative content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  {/* Logo large */}
                  <div className="mb-6">
                    <div className="w-0 h-0 border-l-[24px] border-r-[24px] border-b-[20px] border-l-transparent border-r-transparent border-b-yellow-400 mx-auto" />
                    <div className="w-16 h-1 bg-yellow-400 mx-auto mt-0.5" />
                    <div className="flex justify-center gap-1 mt-1">
                      {[...Array(7)].map((_, i) => (
                        <div key={i} className="w-1.5 h-8 bg-white/70" />
                      ))}
                    </div>
                    <div className="w-16 h-1 bg-yellow-400 mx-auto mt-0.5" />
                  </div>
                  <div className="text-white text-3xl font-700 tracking-widest" style={{ fontFamily: 'var(--font-display)' }}>CASA</div>
                  <div className="text-yellow-400 text-5xl font-900 -mt-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>REIS</div>
                  <div className="mt-6 w-12 h-0.5 bg-yellow-400/50 mx-auto" />
                  <p className="text-white/70 text-sm mt-4 leading-relaxed">
                    Materiais de Construção<br />Reforma e Decoração
                  </p>
                  <div className="mt-6 text-yellow-400 font-700 text-sm tracking-widest" style={{ fontFamily: 'var(--font-display)' }}>
                    FORMIGA • MG
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-6 bg-yellow-400 rounded-xl px-4 py-3 shadow-xl">
                <div className="text-navy text-2xl font-900" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--color-navy)' }}>+30</div>
                <div className="text-navy text-xs font-700" style={{ color: 'var(--color-navy)' }}>Anos de história</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-navy-light rounded-xl px-4 py-3 shadow-xl border border-yellow-400/30"
                style={{ background: 'var(--color-navy-light)' }}>
                <div className="text-yellow-400 text-xl font-900" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>4,5 ★</div>
                <div className="text-white/70 text-xs">416 avaliações</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-display)' }}>Role para baixo</span>
        <div className="w-5 h-8 border border-white/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
