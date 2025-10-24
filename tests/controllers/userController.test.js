import request from 'supertest';
import express from 'express';
import userRoutes from '../../src/routes/userRoutes.js';
import { errorHandler } from '../../src/middlewares/errorHandler.js';

const app = express();
app.use(express.json());
app.use('/api', userRoutes);
app.use(errorHandler);

describe('UserController', () => {
  test('POST /api/login should return token', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'admin', password: '123456' });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.token).toBeDefined();
  });

  test('POST /api/login should return 401 for invalid credentials', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'wrong', password: 'nope' });

    expect(res.statusCode).toBe(401);
    expect(res.body.status).toBe('error');
  });
});
