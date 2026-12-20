import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import net from 'node:net';
import path from 'node:path';

const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');

const HOST = '127.0.0.1';
const STARTUP_TIMEOUT_MS = 30000;
const SHUTDOWN_TIMEOUT_MS = 5000;

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, HOST, () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      server.close((err) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(port);
      });
    });
  });
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function killProcessGroup(child, signal) {
  if (!child.pid) {
    return;
  }

  if (process.platform !== 'win32') {
    try {
      process.kill(-child.pid, signal);
      return;
    } catch {
      // Fallback to killing the direct child process
    }
  }

  child.kill(signal);
}

async function stopServer(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) {
    return;
  }

  await new Promise((resolve) => {
    let settled = false;

    const finish = () => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(forceKillTimer);
      resolve();
    };

    child.once('exit', finish);
    child.once('close', finish);

    const forceKillTimer = setTimeout(() => {
      killProcessGroup(child, 'SIGKILL');
      finish();
    }, SHUTDOWN_TIMEOUT_MS);

    killProcessGroup(child, 'SIGTERM');
  });
}

async function waitForServer(baseUrl, child, stderrChunks) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null || child.signalCode !== null) {
      const stderr = stderrChunks.join('').trim();
      throw new Error(
        `Servidor Next.js encerrou inesperadamente (código ${child.exitCode}).${stderr ? `\n${stderr}` : ''}`
      );
    }

    try {
      const response = await fetch(`${baseUrl}/_not-found`, {
        signal: AbortSignal.timeout(1000),
      });
      if (response.status > 0) {
        return;
      }
    } catch {
      // Servidor ainda iniciando
    }

    await delay(150);
  }

  throw new Error(
    `Tempo limite excedido aguardando o servidor Next.js em ${baseUrl}`
  );
}

export async function setup({ provide }) {
  const envFilePath = path.resolve(process.cwd(), '.env.development');
  if (existsSync(envFilePath)) {
    process.loadEnvFile(envFilePath);
  }

  const port = await getAvailablePort();
  const baseUrl = `http://${HOST}:${port}`;
  const stderrChunks = [];

  const serverProcess = spawn(
    process.execPath,
    [nextBin, 'start', '-H', HOST, '-p', String(port)],
    {
      stdio: ['ignore', 'ignore', 'pipe'],
      detached: process.platform !== 'win32',
      env: {
        ...process.env,
        NODE_ENV: 'production',
      },
    }
  );

  serverProcess.stderr?.on('data', (chunk) => {
    stderrChunks.push(chunk.toString());
  });

  try {
    await waitForServer(baseUrl, serverProcess, stderrChunks);
  } catch (error) {
    await stopServer(serverProcess);
    throw error;
  }

  provide('baseUrl', baseUrl);

  return async function teardown() {
    await stopServer(serverProcess);
  };
}
