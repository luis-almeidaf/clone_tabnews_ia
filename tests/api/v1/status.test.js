import { describe, expect, inject, test } from 'vitest';

const baseUrl = inject('baseUrl');

describe('GET /api/v1/status', () => {
  test('retorna 200 com data/hora atual e status real do banco de dados', async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');

    const body = await response.json();

    expect(body.updated_at).toBeDefined();
    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);

    expect(body.dependencies.database.version).toBe('19.0');
    expect(body.dependencies.database.max_connections).toBe(100);
    expect(body.dependencies.database.opened_connections).toBe(1);
  });

  test('teste sem expect para validar regra do ESLint', async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
