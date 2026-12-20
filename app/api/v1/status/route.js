import database from '../../../../infra/database.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  const updatedAt = new Date().toISOString();

  try {
    const result = await database.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections,
        (SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database()) AS opened_connections;
    `);

    const { version, max_connections, opened_connections } = result.rows[0];

    return Response.json(
      {
        updated_at: updatedAt,
        dependencies: {
          database: {
            version,
            max_connections,
            opened_connections,
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erro ao consultar o status do banco de dados:', error);

    return Response.json(
      { error: 'Não foi possível obter o status do banco de dados.' },
      { status: 500 }
    );
  }
}
