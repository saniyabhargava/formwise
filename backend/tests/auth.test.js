// Minimal happy-path tests to prove the flow. I use a test database via MONGO_URI.
const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config();
const app = require('../src/app');
const User = require('../src/models/User');

beforeAll(async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI missing for tests');
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Auth', () => {
  it('registers then logs in', async () => {
    const email = 'test@example.com';
    const password = 'password123';

    // register
    const r1 = await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'Test', email, password })
      .expect(201);

    expect(r1.body.user.email).toBe(email);
    expect(r1.body.token).toBeDefined();

    // login
    const r2 = await request(app)
      .post('/api/v1/auth/login')
      .send({ email, password })
      .expect(200);

    expect(r2.body.user.email).toBe(email);
    expect(r2.body.token).toBeDefined();
  });
});
