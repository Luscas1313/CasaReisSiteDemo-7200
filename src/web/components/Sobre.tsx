export default function Sobre() {
  const diferenciais = [
    {
      icon: (
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: 'Qualidade Garantida',
      desc: 'Trabalhamos apenas com as melhores marcas do mercado: Durafloor, Biancogres, Villagres, Quartzolit, Perflex e muito mais.',
    },
    {
      icon: (
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'Atendimento Especializado',
      desc: 'Nossa equipe está sempre pronta para orientar você na escolha dos melhores produtos, seja por WhatsApp, telefone ou pessoalmente.',
    },
    {
      icon: (
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: 'Entrega na Sua Obra',
      desc: 'Fazemos entregas diretamente na sua obra, com agilidade e cuidado para que seus materiais cheguem em perfeito estado.',
    },
    {
      icon: (
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Melhores Preços',
      desc: 'Negociamos direto com fornecedores para oferecer o melhor custo-benefício e condições de pagamento flexíveis para você.',
    },
  ];

  return (
    <section id="sobre" className="py-24" style={{ background: 'var(--color-gray-light)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="reveal-left">
            <span className="text-sm font-700 tracking-widest uppercase mb-3 block" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-navy)' }}>
              Nossa História
            </span>
            <h2 className="mb-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-navy)', lineHeight: 1.1 }}>
              DE UM SONHO EM 1993
            </h2>
            <h2 className="mb-6" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
              A UM NOME QUE{' '}
              <span style={{ color: 'var(--color-yellow)', background: 'var(--color-navy)', padding: '0 6px' }}>
                VIROU REFERÊNCIA
              </span>
            </h2>
            <div className="w-16 h-1 bg-yellow-400 mb-6" style={{ background: 'var(--color-yellow)' }} />
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              A Casa Reis nasceu com o sonho de levar qualidade e variedade em materiais de construção para Formiga e toda a região. Com mais de 30 anos de experiência, nos tornamos a escolha certa de quem quer construir, reformar ou decorar.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Trabalhamos com as melhores marcas do mercado, sempre em busca das melhores condições para nossos clientes. Faça uma visita e veja você mesmo por que somos referência!
            </p>
          </div>

          <div className="reveal-right">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl"
                style={{ background: 'var(--color-navy)', padding: '2.5rem' }}>
                <div className="text-center mb-6">
                  <div className="text-yellow-400 text-6xl font-900 mb-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>1993</div>
                  <div className="text-white/60 text-sm tracking-widest uppercase" style={{ fontFamily: 'var(--font-display)' }}>Ano de fundação</div>
                </div>
                <div className="w-full h-px bg-white/10 mb-6" />
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { n: '+30', l: 'Anos no mercado' },
                    { n: '4,5★', l: 'Nota no Google' },
                    { n: '416', l: 'Avaliações' },
                    { n: '100%', l: 'Dedicação' },
                  ].map((s) => (
                    <div key={s.l} className="text-center p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <div className="text-yellow-400 text-2xl font-900" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>{s.n}</div>
                      <div className="text-white/60 text-xs mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-xl border border-yellow-400/20 text-center">
                  <p className="text-white/80 text-sm italic">
                    "Tudo de material de construção, reformar ou decorar, você encontra aqui."
                  </p>
                </div>
              </div>
              {/* Accent */}
              <div className="absolute -top-3 -left-3 w-12 h-12 bg-yellow-400 rounded-full opacity-20" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-yellow-400 rounded-full opacity-20" />
            </div>
          </div>
        </div>

        {/* Diferenciais */}
        <div className="reveal">
          <h3 className="text-center mb-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', color: 'var(--color-navy)' }}>
            POR QUE ESCOLHER A CASA REIS?
          </h3>
          <div className="w-12 h-1 mx-auto mb-12" style={{ background: 'var(--color-yellow)' }} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {diferenciais.map((d, i) => (
              <div
                key={d.title}
                className={`reveal delay-${(i + 1) * 100} bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group`}
                style={{ borderTop: '3px solid var(--color-yellow)' }}
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: 'var(--color-navy)', color: 'var(--color-yellow)' }}>
                  {d.icon}
                </div>
                <h4 className="font-800 mb-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--color-navy)' }}>{d.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
