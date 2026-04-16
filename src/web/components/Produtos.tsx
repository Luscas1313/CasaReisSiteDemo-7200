const produtos = [
  {
    emoji: '🪨',
    nome: 'Pisos e Porcelanatos',
    desc: 'Grande variedade de pisos e porcelanatos das melhores marcas: Biancogres, Villagres, Durafloor e mais. Polidos, acetinados, texturizados e laminados.',
    tags: ['Polido', 'Acetinado', 'Laminado', 'Texturizado'],
    destaque: true,
  },
  {
    emoji: '🚿',
    nome: 'Torneiras e Metais',
    desc: 'Torneiras, chuveiros, duchas e metais sanitários com beleza e funcionalidade. Linhas Lorenzetti, Perflex, e outras marcas premium.',
    tags: ['Banheiro', 'Cozinha', 'Lavatório'],
    destaque: false,
  },
  {
    emoji: '🎨',
    nome: 'Tintas e Revestimentos',
    desc: 'Tintas, argamassas, rejuntes e revestimentos para todas as superfícies. Cores, texturas e acabamentos para transformar seus ambientes.',
    tags: ['Interno', 'Externo', 'Textura'],
    destaque: false,
  },
  {
    emoji: '🛁',
    nome: 'Louças Sanitárias',
    desc: 'Pias, cubas, vasos sanitários e banheiras. Modelos modernos e clássicos para banheiros e lavabos com design sofisticado.',
    tags: ['Banheiro', 'Lavabo', 'Design'],
    destaque: false,
  },
  {
    emoji: '🔌',
    nome: 'Elétrica e Hidráulica',
    desc: 'Materiais elétricos e hidráulicos completos: tubos, conexões, fios, disjuntores e muito mais para sua obra ou reforma.',
    tags: ['Tubos', 'Conexões', 'Fios'],
    destaque: false,
  },
  {
    emoji: '🏗️',
    nome: 'Material Básico de Obra',
    desc: 'Cimento, areia, tijolos, telhas, argamassas e todos os insumos básicos para sua construção do alicerce ao telhado.',
    tags: ['Cimento', 'Tijolo', 'Telha'],
    destaque: false,
  },
  {
    emoji: '💡',
    nome: 'Iluminação',
    desc: 'Luminárias, pendentes LED, arandelas e soluções de iluminação para criar o ambiente perfeito em qualquer espaço.',
    tags: ['LED', 'Pendente', 'Ambiente'],
    destaque: false,
  },
  {
    emoji: '🔒',
    nome: 'Ferragens e Ferramentas',
    desc: 'Fechaduras, dobradiças, puxadores e ferramentas para construção e reforma. Tudo para o acabamento perfeito da sua obra.',
    tags: ['Acabamento', 'Segurança', 'Ferramentas'],
    destaque: false,
  },
];

export default function Produtos() {
  return (
    <section id="produtos" style={{ background: 'var(--color-navy)' }} className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-yellow-400 text-sm font-700 tracking-widest uppercase mb-3 block"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            O que oferecemos
          </span>
          <h2 className="text-white mb-4"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
            NOSSOS{' '}
            <span style={{ color: 'var(--color-yellow)' }}>PRODUTOS</span>
            {' '}E SERVIÇOS
          </h2>
          <div className="w-16 h-1 mx-auto mb-4" style={{ background: 'var(--color-yellow)' }} />
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Tudo que você precisa para construir, reformar ou decorar em um só lugar.
            Visite nossa loja ou entre em contato e veja nossa variedade!
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {produtos.map((p, i) => (
            <div
              key={p.nome}
              className={`product-card reveal delay-${Math.min((i % 4 + 1) * 100, 400)} rounded-xl overflow-hidden cursor-pointer`}
              style={{
                background: p.destaque
                  ? 'var(--color-yellow)'
                  : 'rgba(255,255,255,0.05)',
                border: p.destaque
                  ? 'none'
                  : '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="p-6">
                <div className="text-4xl mb-4">{p.emoji}</div>
                <h3 className="font-800 mb-2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    color: p.destaque ? 'var(--color-navy)' : 'white',
                    fontSize: '1.15rem',
                  }}>
                  {p.nome}
                </h3>
                <p className="text-sm leading-relaxed mb-4"
                  style={{ color: p.destaque ? 'rgba(26,43,107,0.75)' : 'rgba(255,255,255,0.6)' }}>
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full font-600"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        background: p.destaque ? 'rgba(26,43,107,0.15)' : 'rgba(255,215,0,0.15)',
                        color: p.destaque ? 'var(--color-navy)' : 'var(--color-yellow)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal">
          <p className="text-white/60 mb-4">Não encontrou o que precisa? Fale com a gente!</p>
          <a
            href="https://wa.me/5537998425206"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-yellow inline-flex items-center gap-3 px-8 py-4 rounded text-lg"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Consultar Disponibilidade
          </a>
        </div>
      </div>
    </section>
  );
}
