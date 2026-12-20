import { Client } from 'pg';

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '::1', '[::1]'];

function isLocalHost(host) {
  return Boolean(host && LOCAL_HOSTS.includes(host.toLowerCase()));
}

function getSSLConfig(host, connectionString) {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (process.env.POSTGRES_SSL === 'false') {
    return false;
  }

  if (process.env.POSTGRES_SSL === 'true') {
    return {
      rejectUnauthorized: true,
    };
  }

  if (connectionString) {
    try {
      const url = new URL(connectionString);
      const sslMode = url.searchParams.get('sslmode');

      if (sslMode === 'disable') {
        return false;
      }

      if (sslMode === 'no-verify') {
        return {
          rejectUnauthorized: false,
        };
      }

      if (sslMode) {
        return undefined;
      }

      return isLocalHost(url.hostname) ? false : { rejectUnauthorized: true };
    } catch {
      return false;
    }
  }

  return host && !isLocalHost(host) ? { rejectUnauthorized: true } : false;
}

function getClientConfig() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (databaseUrl) {
    const ssl = getSSLConfig(undefined, databaseUrl);
    return ssl === undefined
      ? { connectionString: databaseUrl }
      : { connectionString: databaseUrl, ssl };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: getSSLConfig(process.env.POSTGRES_HOST),
  };
}

async function query(queryObject) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = {
  query,
};

export default database;
