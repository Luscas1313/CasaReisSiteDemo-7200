const avaliacoes = [
  {
    nome: 'Rayssa Machado',
    estrelas: 5,
    texto: 'O Luiz foi um ótimo vendedor, tudo que precisei para a reforma da nossa casa ele estava sempre à disposição para tirar nossas dúvidas e enviar tudo que precisávamos, não importava o dia da semana.',
    tempo: '3 meses atrás',
    badge: 'Local Guide',
  },
  {
    nome: 'Loize Cristine Freitas Soares',
    estrelas: 5,
    texto: 'Tem de tudo que precisamos. O atendimento é ótimo! Sempre encontro o que preciso para minha obra com excelente qualidade e bom preço.',
    tempo: '11 meses atrás',
    badge: 'Local Guide',
  },
  {
    nome: 'Juarez Oliveira',
    estrelas: 5,
    texto: 'Sempre faço entrega de aquecedor solar nessa empresa... Fui muito bem atendido! Equipe super profissional e prestativa.',
    tempo: '6 meses atrás',
    badge: 'Local Guide',
  },
  {
    nome: 'Carlos Eduardo',
    estrelas: 5,
    texto: 'Melhor loja de materiais da cidade! Preços justos, variedade enorme e atendimento de primeira. Recomendo a todos que querem qualidade.',
    tempo: '2 meses atrás',
    badge: 'Cliente',
  },
  {
    nome: 'Ana Paula Souza',
    estrelas: 5,
    texto: 'Reformei minha casa toda com produtos da Casa Reis. O acabamento ficou maravilhoso! Eles têm de tudo e ainda ajudam a escolher o melhor produto.',
    tempo: '4 meses atrás',
    badge: 'Cliente',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < count ? '#FFD700' : '#e5e7eb'}>
          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Avaliacoes() {
  return (
    <section style={{ background: 'var(--color-navy)' }} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="text-yellow-400 text-sm font-700 tracking-widest uppercase mb-3 block"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            O que dizem nossos clientes
          </span>
          <h2 className="text-white mb-4"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
            AVALIAÇÕES{' '}
            <span style={{ color: 'var(--color-yellow)' }}>GOOGLE</span>
          </h2>
          <div className="w-16 h-1 mx-auto mb-6" style={{ background: 'var(--color-yellow)' }} />

          {/* Google rating summary */}
          <div className="inline-flex items-center gap-4 rounded-2xl px-8 py-4"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,215,0,0.2)' }}>
            <div>
              <div className="text-yellow-400 text-5xl font-900" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>4,5</div>
              <Stars count={5} />
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-left">
              <div className="text-white font-700 text-lg" style={{ fontFamily: 'var(--font-display)' }}>416 avaliações</div>
              <div className="text-white/50 text-sm">no Google Maps</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-white/70 text-sm">Google</span>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {avaliacoes.map((a, i) => (
            <div
              key={a.nome}
              className={`testimonial-card reveal delay-${Math.min((i % 3 + 1) * 100, 400)} rounded-xl p-6`}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {/* Stars */}
              <div className="mb-4">
                <Stars count={a.estrelas} />
              </div>

              {/* Quote */}
              <p className="text-white/80 text-sm leading-relaxed mb-5 italic">
                "{a.texto}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4"
                style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-800 text-sm flex-shrink-0"
                  style={{ background: 'var(--color-yellow)', color: 'var(--color-navy)', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                  {a.nome.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-700 text-sm truncate" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                    {a.nome}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-white/40 text-xs">{a.tempo}</span>
                    {a.badge === 'Local Guide' && (
                      <span className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: 'rgba(255,215,0,0.15)', color: 'var(--color-yellow)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                        Local Guide
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more */}
        <div className="text-center mt-10 reveal">
          <a
            href="https://g.co/kgs/casareis"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-yellow inline-flex items-center gap-2 px-6 py-3 rounded"
          >
            Ver todas as 416 avaliações no Google
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
