import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Início', href: '#hero' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Produtos', href: '#produtos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'navbar-scrolled' : 'bg-transparent'
      }`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative">
              {/* Logo mark */}
              <div className="w-10 h-10 flex flex-col items-center justify-center">
                <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-b-[10px] border-l-transparent border-r-transparent border-b-yellow-400" />
                <div className="w-8 h-[2px] bg-yellow-400 mt-[1px]" />
                <div className="flex gap-[2px] mt-[2px]">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-[3px] h-4 bg-white opacity-80" />
                  ))}
                </div>
                <div className="w-8 h-[2px] bg-yellow-400 mt-[2px]" />
              </div>
            </div>
            <div className="leading-tight">
              <span className="block text-white text-sm font-600 tracking-widest uppercase" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>CASA</span>
              <span className="block text-yellow-400 text-xl font-900 tracking-wider -mt-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>REIS</span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/90 hover:text-yellow-400 font-700 text-sm tracking-widest uppercase transition-colors duration-200"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem' }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wa.me/5537998425206"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-yellow px-5 py-2 rounded text-sm"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.85rem' }}
            >
              Fale Conosco
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu md:hidden ${menuOpen ? 'open' : ''}`}>
          <div className="bg-navy pb-4 px-2 space-y-1" style={{ background: 'var(--color-navy-dark)' }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 px-4 text-white/90 hover:text-yellow-400 hover:bg-white/5 font-700 tracking-widest uppercase transition-colors rounded"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wa.me/5537998425206"
              target="_blank"
              rel="noopener noreferrer"
              className="block mx-4 mt-3 btn-yellow px-5 py-3 rounded text-center"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
