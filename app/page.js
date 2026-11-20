import { Suspense } from 'react';
import ConfettiCelebration from './ConfettiCelebration';
import RefreshButton from './RefreshButton';

export const dynamic = 'force-dynamic';

async function getTabNewsStats() {
  try {
    const res = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
      {
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
        },
      }
    );

    if (!res.ok) {
      throw new Error(`Status de erro HTTP: ${res.status}`);
    }

    const totalHeader = res.headers.get('x-pagination-total-rows');
    const total = totalHeader ? parseInt(totalHeader, 10) : null;

    return {
      totalContents: total,
      error: null,
      fetchedAt: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };
  } catch (err) {
    console.error('Falha ao obter dados da API do TabNews:', err);
    return {
      totalContents: null,
      error: 'Não foi possível carregar o total de conteúdos neste momento.',
      fetchedAt: null,
    };
  }
}

function StatsSkeleton() {
  return (
    <section
      className="stats-section"
      aria-label="Carregando estatísticas do TabNews"
    >
      <div className="stats-box stats-box--loading">
        <div className="stats-header">
          <span className="stats-label">
            Total de conteúdos publicados no TabNews
          </span>
          <span className="api-badge">API ao vivo</span>
        </div>
        <div className="stats-value-container">
          <span className="stats-skeleton-number" />
          <span className="stats-unit">conteúdos indexados</span>
        </div>
        <div className="stats-footer">
          <span className="stats-info">Consultando a API pública…</span>
        </div>
      </div>
    </section>
  );
}

async function TabNewsStats() {
  const { totalContents, error, fetchedAt } = await getTabNewsStats();

  const formattedTotal =
    totalContents !== null
      ? new Intl.NumberFormat('pt-BR').format(totalContents)
      : null;

  return (
    <section className="stats-section" aria-label="Estatísticas do TabNews">
      <div className="stats-box">
        <div className="stats-header">
          <span className="stats-label">
            Total de conteúdos publicados no TabNews
          </span>
          <span className="api-badge" title="Lido a cada requisição">
            API ao vivo
          </span>
        </div>

        {totalContents !== null ? (
          <div className="stats-value-container">
            <span className="stats-number">{formattedTotal}</span>
            <span className="stats-unit">conteúdos indexados</span>
          </div>
        ) : (
          <div className="stats-error">
            <span>{error}</span>
          </div>
        )}

        <div className="stats-footer">
          <span className="stats-info">
            Dado lido diretamente na API pública a cada acesso{' '}
            {fetchedAt ? `(última leitura às ${fetchedAt})` : null}.
          </span>
          <RefreshButton />
        </div>
      </div>
    </section>
  );
}

const externalLinkIcon = (
  <svg
    className="external-icon"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Home() {
  return (
    <main className="construction-container">
      <ConfettiCelebration />

      <div className="construction-card">
        <div className="status-badge-wrapper">
          <span className="status-badge">
            <span className="pulse-indicator"></span>
            Em Construção
          </span>
        </div>

        <div className="brand-header">
          <h1 className="brand-title">
            Tab<span className="brand-accent">News</span>
          </h1>
        </div>

        <p className="main-phrase">
          &ldquo;Estamos neste exato momento reconstruindo o TabNews, um lugar
          na internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto&rdquo;
        </p>

        <Suspense fallback={<StatsSkeleton />}>
          <TabNewsStats />
        </Suspense>

        <div className="action-container">
          <a
            href="https://www.tabnews.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="official-link-btn"
          >
            <span>Acessar o site oficial do TabNews</span>
            {externalLinkIcon}
          </a>
        </div>

        <footer className="card-footer">
          <p>
            Clone TabNews &bull; Desenvolvido com Next.js &bull; Sincronização em
            tempo real
          </p>
        </footer>
      </div>
    </main>
  );
}
