const request = require('supertest');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'test-secret';
const token = jwt.sign({ id: 1, email: 'test@example.com' }, process.env.JWT_SECRET);
const auth = { Authorization: `Bearer ${token}` };

jest.mock('../db', () => ({ query: jest.fn(), connect: jest.fn() }));
const pool = require('../db');
const app = require('../app');

beforeEach(() => {
  pool.query.mockReset();
});

describe('GET /api/auth/me', () => {
  test('returns 401 without a token', async () => {
    const res = await request(app).get('/api/auth/me');

    expect(res.statusCode).toBe(401);
  });

  test('returns 200 with the profile and no password hash', async () => {
    pool.query.mockResolvedValueOnce({
      rows: [{ id: 1, name: 'Vishnu', email: 'test@example.com', created_at: '2026-11-20T00:00:00Z' }],
    });

    const res = await request(app).get('/api/auth/me').set(auth);

    expect(res.statusCode).toBe(200);
    expect(res.body.user.name).toBe('Vishnu');
    expect(res.body.user.password_hash).toBeUndefined();
    expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('FROM users'), [1]);
  });

  test('returns 404 when the user no longer exists', async () => {
    pool.query.mockResolvedValueOnce({ rows: [] });

    const res = await request(app).get('/api/auth/me').set(auth);

    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('User not found');
  });
});