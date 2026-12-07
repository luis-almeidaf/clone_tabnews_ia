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
      className="stats stats--loading"
      aria-label="Carregando estatísticas"
    >
      <div className="stats-meta">
        <span className="stats-label">Conteúdos publicados</span>
        <span className="live-tag">Ao vivo</span>
      </div>
      <div className="stats-value">
        <span className="stats-skeleton" />
        <span className="stats-unit">conteúdos indexados</span>
      </div>
      <div className="stats-actions">
        <span className="stats-info">Consultando a API pública…</span>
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
    <section className="stats" aria-label="Estatísticas do TabNews">
      <div className="stats-meta">
        <span className="stats-label">Conteúdos publicados</span>
        <span className="live-tag" title="Lido a cada requisição">
          Ao vivo
        </span>
      </div>

      {totalContents !== null ? (
        <div className="stats-value">
          <span className="stats-number">{formattedTotal}</span>
          <span className="stats-unit">conteúdos indexados</span>
        </div>
      ) : (
        <div className="stats-error">{error}</div>
      )}

      <div className="stats-actions">
        <span className="stats-info">
          Dado da API pública a cada acesso
          {fetchedAt ? ` · ${fetchedAt}` : null}
        </span>
        <RefreshButton />
      </div>
    </section>
  );
}

const externalLinkIcon = (
  <svg
    className="cta-icon"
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
    <main className="page">
      <div className="page-atmosphere" aria-hidden="true" />
      <ConfettiCelebration />

      <div className="content">
        <p className="status-row">
          <span className="status-dot" aria-hidden="true" />
          Em manutenção
        </p>

        <h1 className="brand">
          Tab<span className="brand-accent">News</span>
        </h1>

        <p className="lede">
          <q>
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto
          </q>
        </p>

        <Suspense fallback={<StatsSkeleton />}>
          <TabNewsStats />
        </Suspense>

        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="cta"
        >
          <span>Acessar o TabNews oficial</span>
          {externalLinkIcon}
        </a>

        <footer className="page-footer">
          Clone TabNews · Next.js · sincronização em tempo real
        </footer>
      </div>
    </main>
  );
}
