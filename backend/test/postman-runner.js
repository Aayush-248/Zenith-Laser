import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { MongoMemoryServer } from 'mongodb-memory-server';
import newman from 'newman';

const port = 4010;
const baseUrl = `http://localhost:${port}`;
const backendDirectory = fileURLToPath(new URL('../', import.meta.url));
let mongo;
let server;

async function waitForServer() {
  for (let attempt = 0; attempt < 240; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/api/v1/health`);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await delay(250);
  }

  throw new Error('Backend did not become ready');
}

try {
  mongo = await MongoMemoryServer.create({
    binary: { version: '7.0.14' },
  });

  server = spawn(process.execPath, ['src/server.js'], {
    cwd: backendDirectory,
    env: {
      ...process.env,
      NODE_ENV: 'test',
      MONGO_URI: mongo.getUri(),
      JWT_SECRET: 'postman-test-secret',
      JWT_EXPIRES_IN: '1h',
      PORT: String(port),
      CORS_ORIGIN: '*',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  server.stdout.on('data', (chunk) => process.stdout.write(chunk));
  server.stderr.on('data', (chunk) => process.stderr.write(chunk));
  server.on('error', (error) => {
    throw error;
  });

  await waitForServer();

  await new Promise((resolve, reject) => {
    newman.run(
      {
        collection: fileURLToPath(
          new URL('../postman/zenith-laser.postman_collection.json', import.meta.url),
        ),
        reporters: 'cli',
      },
      (error, summary) => {
        if (error) {
          reject(error);
          return;
        }

        if (summary.run.failures.length > 0) {
          reject(new Error(`${summary.run.failures.length} Postman assertion(s) failed`));
          return;
        }

        resolve();
      },
    );
  });
} finally {
  if (server) {
    server.kill('SIGTERM');
  }
  if (mongo) {
    await mongo.stop();
  }
}
