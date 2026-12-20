import { Client } from 'pg';

function getClientConfig() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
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
