'use client';

import { useState, useMemo } from 'react';
import { wowExpansions } from './expansions';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Ranking ordenado da maior para a menor nota
  const sortedRanking = useMemo(() => {
    return [...wowExpansions].sort((a, b) => b.score - a.score);
  }, []);

  // Expansões filtradas por era e busca
  const filteredExpansions = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return wowExpansions.filter((exp) => {
      const matchesFilter = activeFilter === 'all' || exp.era === activeFilter;
      const matchesSearch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.subtitle.toLowerCase().includes(q) ||
        exp.releaseYear.toString().includes(q) ||
        exp.summary.toLowerCase().includes(q) ||
        exp.features.some(
          (f) =>
            f.title.toLowerCase().includes(q) ||
            f.desc.toLowerCase().includes(q)
        );
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const scrollToExpansion = (id) => {
    // Se o filtro atual ocultar o card, reseta para mostrar todos
    const target = wowExpansions.find((e) => e.id === id);
    if (target && activeFilter !== 'all' && target.era !== activeFilter) {
      setActiveFilter('all');
    }
    if (searchQuery !== '') {
      setSearchQuery('');
    }

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.style.outline = '2px solid var(--gold-primary)';
        el.style.boxShadow = '0 0 30px rgba(212, 175, 55, 0.4)';
        el.style.transform = 'scale(1.015)';
        setTimeout(() => {
          el.style.outline = '';
          el.style.boxShadow = '';
          el.style.transform = '';
        }, 1500);
      }
    }, 60);
  };

  return (
    <>
      {/* Header / Hero */}
      <header className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="site-badge">
            <span className="badge-icon">⚔️</span> Guia Definitivo & Crítica
          </div>
          <h1 className="hero-title">
            <span className="gold-text">World of Warcraft</span>
            <span className="sub-title">A Retrospectiva Completa de Todas as Expansões</span>
          </h1>
          <p className="hero-description">
            Desde a travessia pelo Portal Negro em 2007 até os segredos subterrâneos de Khaz Algar em <em>The War Within</em>. 
            Uma análise aprofundada de quase duas décadas de história, raid design, inovações e tropeços no maior MMORPG de todos os tempos.
          </p>

          <div className="hero-stats">
            <div className="stat-card">
              <span className="stat-number">10</span>
              <span className="stat-label">Expansões Lançadas</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">20+</span>
              <span className="stat-label">Anos de História</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">9.8</span>
              <span className="stat-label">Maior Nota (WotLK)</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">The Worldsoul</span>
              <span className="stat-label">Nova Trilogia Ativa</span>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Nav */}
      <nav className="sticky-nav">
        <div className="container nav-container">
          <div className="filter-group">
            <button
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              Todas as Expansões
            </button>
            <button
              className={`filter-btn ${activeFilter === 'classic-era' ? 'active' : ''}`}
              onClick={() => setActiveFilter('classic-era')}
            >
              A Era Dourada (2007-2010)
            </button>
            <button
              className={`filter-btn ${activeFilter === 'middle-era' ? 'active' : ''}`}
              onClick={() => setActiveFilter('middle-era')}
            >
              Era de Mudanças (2012-2016)
            </button>
            <button
              className={`filter-btn ${activeFilter === 'borrowed-power' ? 'active' : ''}`}
              onClick={() => setActiveFilter('borrowed-power')}
            >
              Poder Emprestado (2018-2020)
            </button>
            <button
              className={`filter-btn ${activeFilter === 'modern-era' ? 'active' : ''}`}
              onClick={() => setActiveFilter('modern-era')}
            >
              Nova Geração (2022-2024+)
            </button>
          </div>

          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar por nome, ano ou recurso..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container main-content">
        
        {/* Seção de Ranking Geral */}
        <section className="ranking-section">
          <div className="section-header">
            <h2 className="section-title">🏆 Ranking Crítico: Da Melhor à Menor Avaliada</h2>
            <p className="section-subtitle">
              Classificação ponderada baseada em qualidade de raid design, gameplay, relevância histórica e estabilidade de sistemas. Clique em qualquer card para ir direto à review.
            </p>
          </div>

          <div className="ranking-grid">
            {sortedRanking.map((exp, index) => {
              let topClass = '';
              if (index === 0) topClass = 'top-1';
              else if (index === 1) topClass = 'top-2';
              else if (index === 2) topClass = 'top-3';

              return (
                <div
                  key={exp.id}
                  className={`ranking-item ${topClass}`}
                  onClick={() => scrollToExpansion(exp.id)}
                  title={`Ver review completa de ${exp.title}`}
                >
                  <div className="ranking-left">
                    <span className="ranking-position">{index + 1}</span>
                    <div>
                      <div className="ranking-name">{exp.title}</div>
                      <div className="ranking-year">
                        {exp.releaseYear} • Nível Máx: {exp.levelCap}
                      </div>
                    </div>
                  </div>
                  <div className="ranking-score">{exp.score.toFixed(1)}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Reviews das Expansões */}
        <section className="reviews-section">
          <div className="section-header">
            <h2 className="section-title">📜 Análise Completa de Cada Expansão</h2>
            <p className="section-subtitle">
              Cronologia oficial em ordem de lançamento pelo Portal Negro até o núcleo de Azeroth.
            </p>
          </div>

          <div className="expansions-list">
            {filteredExpansions.length === 0 ? (
              <div className="empty-state">
                <h3>Nenhuma expansão encontrada</h3>
                <p>
                  Nenhuma expansão corresponde aos filtros aplicados ("{searchQuery}"). Tente outro termo ou selecione "Todas as Expansões".
                </p>
              </div>
            ) : (
              filteredExpansions.map((exp) => (
                <article
                  key={exp.id}
                  className="expansion-card"
                  id={exp.id}
                  style={{ '--accent-color': exp.accentColor }}
                >
                  <header className="card-header">
                    <div className="card-title-area">
                      <div className="card-meta-tags">
                        <span className="meta-tag accent">Ano {exp.releaseYear}</span>
                        <span className="meta-tag">Nível Máx: {exp.levelCap}</span>
                        <span className="meta-tag era">{exp.eraLabel}</span>
                      </div>
                      <h3 className="card-title">{exp.title}</h3>
                      <span className="card-subtitle">"{exp.subtitle}"</span>
                    </div>

                    <div className="score-badge-container">
                      <span className="score-badge-number">{exp.score.toFixed(1)}</span>
                      <span className="score-badge-max">/ 10</span>
                      <span className="score-badge-tier">{exp.tier}</span>
                    </div>
                  </header>

                  <div className="card-body">
                    <div className="review-text-section">
                      <span className="section-label">Visão Geral & Impacto</span>
                      <p className="review-summary">{exp.summary}</p>
                    </div>

                    <div className="features-section">
                      <span className="section-label">Principais Inovações & Conteúdos</span>
                      <div className="features-grid">
                        {exp.features.map((feature, fIdx) => (
                          <div key={fIdx} className="feature-box">
                            <h4>⚡ {feature.title}</h4>
                            <p>{feature.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pros-cons-grid">
                      <ul className="pros-list">
                        <li className="pros-title">Pontos Fortes</li>
                        {exp.pros.map((pro, pIdx) => (
                          <li key={pIdx}>{pro}</li>
                        ))}
                      </ul>

                      <ul className="cons-list">
                        <li className="cons-title">Pontos Fracos</li>
                        {exp.cons.map((con, cIdx) => (
                          <li key={cIdx}>{con}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="verdict-box">
                      <span className="verdict-icon">⚖️</span>
                      <div className="verdict-content">
                        <strong>Veredito do Crítico:</strong>
                        <p>{exp.verdict}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Worldsoul Saga */}
        <section className="future-section">
          <div className="future-banner">
            <div className="future-badge">O Futuro de Azeroth</div>
            <h2>A Saga da Alma do Mundo (The Worldsoul Saga)</h2>
            <p>
              Iniciada em 2024 com <strong>The War Within</strong>, a Blizzard anunciou uma trilogia épica que celebra os 20 anos da franquia e pavimentará as próximas duas décadas do MMORPG:
            </p>
            <div className="future-cards">
              <div className="future-card done">
                <span className="card-status">Disponível Agora</span>
                <h3>1. The War Within (2024)</h3>
                <p>A descida ao coração subterrâneo de Azeroth, enfrentando a mensageira Xal'atath e o império Nerubiano em Khaz Algar.</p>
              </div>
              <div className="future-card upcoming">
                <span className="card-status upcoming-tag">Em Desenvolvimento</span>
                <h3>2. Midnight</h3>
                <p>O retorno ao Velho Mundo, reunindo todas as tribos e facções élficas em Quel'Thalas para repelir a invasão do Vazio à Nascente do Sol.</p>
              </div>
              <div className="future-card upcoming">
                <span className="card-status upcoming-tag">Conclusão da Trilogia</span>
                <h3>3. The Last Titan</h3>
                <p>O retorno a Nortúndria (Northrend) e Ulduar, onde os Titãs voltam pessoalmente a Azeroth para revelar uma conspiração primordial.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            <span className="logo-gold">CRÔNICAS DE AZEROTH</span>
            <p>Um tributo analítico e independente à história do World of Warcraft.</p>
          </div>
          <div className="footer-meta">
            <p>World of Warcraft® e Blizzard Entertainment® são marcas comerciais ou registradas da Blizzard Entertainment Inc.</p>
            <p>Desenvolvido para fãs, novatos e veteranos de Azeroth. Pela Horda! Pela Aliança! Por Azeroth!</p>
          </div>
        </div>
      </footer>
    </>
  );
}
