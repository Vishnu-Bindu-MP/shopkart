const request = require('supertest');

jest.mock('../db', () => ({ query: jest.fn(), connect: jest.fn() }));
const app = require('../app');

describe('login rate limit', () => {
  test('returns 429 after 10 failed attempts', async () => {
    for (let i = 0; i < 10; i += 1) {
      const res = await request(app).post('/api/auth/login').send({});
      expect(res.statusCode).toBe(400);
    }

    const blocked = await request(app).post('/api/auth/login').send({});

    expect(blocked.statusCode).toBe(429);
    expect(blocked.body.error).toBe('Too many attempts. Please try again in a few minutes.');
  });
});