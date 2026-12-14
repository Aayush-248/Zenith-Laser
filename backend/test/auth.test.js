import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import jwt from 'jsonwebtoken';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-secret';

let mongo;
let app;
let env;

before(async () => {
  ({ app } = await import('../src/app.js'));
  ({ env } = await import('../src/config/env.js'));
  mongo = await MongoMemoryServer.create({
    binary: { version: '7.0.14' },
  });
  await mongoose.connect(mongo.getUri());
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

test('health route returns ok', async () => {
  const response = await request(app).get('/api/v1/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('register and login issue valid JWTs', async () => {
  const credentials = {
    name: 'Zenith Tester',
    email: 'tester@example.com',
    password: 'secure-password',
  };

  const registerResponse = await request(app)
    .post('/api/v1/auth/register')
    .send(credentials);

  assert.equal(registerResponse.status, 201);
  assert.equal(registerResponse.body.user.email, credentials.email);
  assert.equal(registerResponse.body.user.passwordHash, undefined);

  const loginResponse = await request(app)
    .post('/api/v1/auth/login')
    .send({
      email: credentials.email,
      password: credentials.password,
    });

  assert.equal(loginResponse.status, 200);
  const payload = jwt.verify(loginResponse.body.token, env.jwtSecret);
  assert.equal(payload.email, credentials.email);
  assert.ok(payload.exp > payload.iat);
});

test('login rejects invalid credentials', async () => {
  const response = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: 'tester@example.com', password: 'wrong-password' });

  assert.equal(response.status, 401);
  assert.equal(response.body.error, 'Invalid email or password');
});
