import { useState } from 'react';

export default function Contato() {
  const [form, setForm] = useState({ nome: '', telefone: '', mensagem: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Olá! Vim pelo site da Casa Reis.\n\nNome: ${form.nome}\nTelefone: ${form.telefone}\n\nMensagem: ${form.mensagem}`
    );
    window.open(`https://wa.me/5537998425206?text=${msg}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contato" className="py-24" style={{ background: 'var(--color-gray-light)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="text-sm font-700 tracking-widest uppercase mb-3 block"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-navy)' }}>
            Estamos aqui para você
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-navy)', lineHeight: 1.1 }}>
            ENTRE EM{' '}
            <span style={{ color: 'var(--color-yellow)', background: 'var(--color-navy)', padding: '0 6px' }}>
              CONTATO
            </span>
          </h2>
          <div className="w-16 h-1 mx-auto mt-4" style={{ background: 'var(--color-yellow)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — info */}
          <div className="space-y-6 reveal-left">
            {/* WhatsApp */}
            <a
              href="https://wa.me/5537998425206"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-6 rounded-xl group transition-all duration-300 hover:shadow-xl"
              style={{ background: 'var(--color-navy)', border: '1px solid rgba(255,215,0,0.2)' }}
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                style={{ background: '#25D366' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-white/60 text-xs uppercase tracking-widest mb-1" style={{ fontFamily: 'var(--font-display)' }}>WhatsApp</div>
                <div className="text-yellow-400 font-900 text-xl" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>
                  (37) 99842-5206
                </div>
                <div className="text-white/50 text-sm mt-0.5">Chama no Zap — respondemos rápido!</div>
              </div>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-yellow-400/50 group-hover:text-yellow-400 transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Telefone */}
            <a
              href="tel:+553733221171"
              className="flex items-center gap-5 p-6 rounded-xl group transition-all duration-300 hover:shadow-xl"
              style={{ background: 'var(--color-navy)', border: '1px solid rgba(255,215,0,0.2)' }}
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                style={{ background: 'var(--color-yellow)' }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#1A2B6B" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-white/60 text-xs uppercase tracking-widest mb-1" style={{ fontFamily: 'var(--font-display)' }}>Telefone</div>
                <div className="text-yellow-400 font-900 text-xl" style={{ fontFamily: 'var(--font-display)', fontWeight: 900 }}>
                  (37) 3322-1171
                </div>
                <div className="text-white/50 text-sm mt-0.5">Seg a Sex: 7h30 – 18h | Sáb: 7h30 – 12h</div>
              </div>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-yellow-400/50 group-hover:text-yellow-400 transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Endereço */}
            <a
              href="https://maps.google.com/?q=R.+Dr.+Teixeira+Soares,+765,+Formiga,+MG"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-6 rounded-xl group transition-all duration-300 hover:shadow-xl"
              style={{ background: 'var(--color-navy)', border: '1px solid rgba(255,215,0,0.2)' }}
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                style={{ background: 'rgba(255,215,0,0.15)', border: '2px solid rgba(255,215,0,0.3)' }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#FFD700" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-white/60 text-xs uppercase tracking-widest mb-1" style={{ fontFamily: 'var(--font-display)' }}>Endereço</div>
                <div className="text-white font-700" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  Rua Dr. Teixeira Soares, 765
                </div>
                <div className="text-white/50 text-sm mt-0.5">Engenho Serra — Formiga, MG, 35570-000</div>
              </div>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-yellow-400/50 group-hover:text-yellow-400 transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/casareisformiga/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 p-6 rounded-xl group transition-all duration-300 hover:shadow-xl"
              style={{ background: 'var(--color-navy)', border: '1px solid rgba(255,215,0,0.2)' }}
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-white/60 text-xs uppercase tracking-widest mb-1" style={{ fontFamily: 'var(--font-display)' }}>Instagram</div>
                <div className="text-white font-700" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  @casareisformiga
                </div>
                <div className="text-white/50 text-sm mt-0.5">Siga e veja nossas novidades!</div>
              </div>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="text-yellow-400/50 group-hover:text-yellow-400 transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right — form */}
          <div className="reveal-right">
            <div className="rounded-2xl p-8 shadow-xl" style={{ background: 'var(--color-navy)' }}>
              <h3 className="text-white text-2xl font-800 mb-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                Envie uma mensagem
              </h3>
              <p className="text-white/50 text-sm mb-6">
                Preencha o formulário e entraremos em contato via WhatsApp!
              </p>

              {sent ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <div className="text-yellow-400 font-800 text-xl" style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                    Mensagem enviada!
                  </div>
                  <p className="text-white/60 mt-2 text-sm">Abrindo WhatsApp para finalizar...</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-white/70 text-sm mb-1.5 block" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                      SEU NOME *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.nome}
                      onChange={(e) => setForm({ ...form, nome: e.target.value })}
                      placeholder="João Silva"
                      className="w-full px-4 py-3 rounded-lg text-white placeholder-white/30 outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.07)',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(255,215,0,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(255,215,0,0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div>
                    <label className="text-white/70 text-sm mb-1.5 block" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                      TELEFONE
                    </label>
                    <input
                      type="tel"
                      value={form.telefone}
                      onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                      placeholder="(37) 99999-9999"
                      className="w-full px-4 py-3 rounded-lg text-white placeholder-white/30 outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.07)',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(255,215,0,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(255,215,0,0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div>
                    <label className="text-white/70 text-sm mb-1.5 block" style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                      MENSAGEM *
                    </label>
                    <textarea
                      required
                      value={form.mensagem}
                      onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                      placeholder="Olá! Gostaria de saber mais sobre..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg text-white placeholder-white/30 outline-none transition-all resize-none"
                      style={{
                        background: 'rgba(255,255,255,0.07)',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(255,215,0,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(255,215,0,0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-yellow w-full py-4 rounded-lg text-base flex items-center justify-center gap-3"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Enviar via WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
