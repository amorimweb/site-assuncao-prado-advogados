'use client';
import {site} from './config';
import {useEffect, useRef, useState} from 'react';

const Arrow = () => <span aria-hidden>↗</span>;

export default function Page() {
  const [menu, setMenu] = useState(false);
  const heroImgRef = useRef<HTMLImageElement>(null);

  const phoneDigits = site.phone.replace(/\D/g, '');
  const telHref = `tel:+55${phoneDigits}`;
  const mailHref = `mailto:${site.email}`;
  const ctaHref = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de falar com ' + site.name + '.')}`
    : telHref;
  const ctaLabel = site.whatsapp ? 'Fale com o escritório' : 'Ligar para o escritório';
  const navCtaLabel = site.whatsapp ? 'Agendar' : 'Ligar';

  const tickerParts = [
    site.name.toUpperCase(),
    'PARAUAPEBAS · PARÁ',
    site.address.toUpperCase(),
    site.phone,
  ];
  const tickerText = tickerParts.join('   ·   ') + '   ·   ';

  // Reveals lentos ao entrar na viewport — substitui a dependência de
  // animation-timeline (ainda irregular entre navegadores) por um
  // IntersectionObserver simples, respeitando prefers-reduced-motion.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('seen'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('seen');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Parallax suave na foto da fachada + cabeçalho que ganha opacidade
  // ao rolar — movimento discreto, sem "urgência".
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.getElementById('siteHeader');
    const heroImg = heroImgRef.current;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > 12);
        if (heroImg && !reduced) {
          const shift = Math.min(y * 0.12, 90);
          heroImg.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <main className={`theme-${site.theme}`}>
      <header id="siteHeader">
        <a className="brand" href="#inicio">
          <b>{site.monogram}</b>
          <span>{site.short}</span>
        </a>
        <button
          className="menu"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="nav"
          aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
        >
          {menu ? 'Fechar' : 'Menu'}
        </button>
        <nav id="nav" className={menu ? 'open' : ''} aria-label="Navegação principal">
          <a href="#atuacao" onClick={() => setMenu(false)}>Atuação</a>
          <a href="#escritorio" onClick={() => setMenu(false)}>Escritório</a>
          <a href="#contato" onClick={() => setMenu(false)}>Contato</a>
          <a className="navCta" href={ctaHref}>{navCtaLabel} <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <img
          ref={heroImgRef}
          src={site.image}
          alt="Fachada do escritório Assunção e Prado Advogados, em mármore com detalhes em vinho"
          fetchPriority="high"
        />
        <div className="veil" />
        <div className="heroCopy reveal">
          <small>{site.kicker}</small>
          <span className="goldRule" aria-hidden="true" />
          <h1>{site.title}</h1>
          <p>{site.intro}</p>
          <div className="actions">
            <a className="primary" href={ctaHref}>{ctaLabel} <Arrow /></a>
            <a className="textLink" href="#atuacao">Conheça a atuação ↓</a>
          </div>
        </div>
        <div className="sideNote">PARAUAPEBAS · PARÁ</div>
        <div className="scroll">Role para descobrir</div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marqueeTrack">
          <span>{tickerText}</span>
          <span>{tickerText}</span>
        </div>
      </div>

      <section className="manifest reveal">
        <span>01 · NOSSA VISÃO</span>
        <em className="goldLine centered" aria-hidden="true" />
        <blockquote>&ldquo;{site.quote}&rdquo;</blockquote>
      </section>

      <section className="areas" id="atuacao">
        <div className="sectionHead reveal">
          <span>02 · ÁREAS DE ATUAÇÃO</span>
          <h2>Direito explicado<br />com clareza.</h2>
          <p>Cada demanda começa com escuta atenta, análise responsável e orientação objetiva sobre os caminhos possíveis.</p>
        </div>
        <div className="areaList">
          {site.areas.map((a, i) => (
            <article className="reveal" key={a[0]} style={{ transitionDelay: `${i * 90}ms` }}>
              <i>0{i + 1}</i>
              <h3>{a[0]}</h3>
              <p>{a[1]}</p>
              <Arrow />
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="escritorio">
        <div className="aboutVisual reveal">
          <img
            src={site.image}
            alt="Detalhe do logotipo Assunção e Prado gravado em mármore na fachada do escritório"
            loading="lazy"
            decoding="async"
          />
          <span className="frameLine" aria-hidden="true" />
          <div className="stamp">
            {site.monogram}
            <small>PARAUAPEBAS · PA</small>
          </div>
        </div>
        <div className="aboutCopy reveal">
          <span>03 · O ESCRITÓRIO</span>
          <h2>Presença quando<br />mais importa.</h2>
          <p>{site.about}</p>
          <ul>
            {site.values.map((v) => (
              <li key={v}><b>✓</b>{v}</li>
            ))}
          </ul>
          <a className="textLink" href={ctaHref}>Converse sobre seu caso <Arrow /></a>
        </div>
      </section>

      <section className="process">
        <div className="sectionHead reveal">
          <span>04 · COMO TRABALHAMOS</span>
          <h2>Estratégia começa<br />por entender.</h2>
        </div>
        <div className="steps">
          <article className="reveal"><b>01</b><h3>Escuta</h3><p>Compreensão do contexto, documentos e prioridades.</p></article>
          <article className="reveal" style={{ transitionDelay: '90ms' }}><b>02</b><h3>Análise</h3><p>Leitura técnica e apresentação clara dos caminhos jurídicos.</p></article>
          <article className="reveal" style={{ transitionDelay: '180ms' }}><b>03</b><h3>Condução</h3><p>Acompanhamento responsável e comunicação ao longo do trabalho.</p></article>
        </div>
        <div className="processFoot reveal">
          <em className="goldLine wide" aria-hidden="true" />
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contactTitle reveal">
          <small>05 · CONTATO</small>
          <h2>Vamos conversar?</h2>
          <p>Visite o escritório ou entre em contato para apresentar sua demanda.</p>
          <a className="primary light" href={ctaHref}>{ctaLabel} <Arrow /></a>
        </div>
        <div className="contactInfo reveal">
          <div>
            <small>ENDEREÇO</small>
            <p>{site.address}</p>
            <a href={site.map}>Ver no Google Maps <Arrow /></a>
          </div>
          <div>
            <small>TELEFONE</small>
            <p>{site.phone}</p>
            <a href={telHref}>Ligar agora <Arrow /></a>
          </div>
          <div>
            <small>E-MAIL</small>
            <a href={mailHref}>{site.email} <Arrow /></a>
          </div>
        </div>
      </section>

      <footer>
        <div className="brand"><b>{site.monogram}</b><span>{site.short}</span></div>
        <p>Conteúdo informativo. Cada situação jurídica exige análise individual.</p>
        <span>© 2026 {site.short}</span>
      </footer>

      <a className="callFloat" href={telHref} aria-label="Ligar para o escritório">Ligar agora</a>
    </main>
  );
}
