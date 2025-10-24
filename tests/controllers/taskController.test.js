import express from 'express';
import request from 'supertest';
import * as taskController from '../../src/controllers/taskController.js';
import * as taskService from '../../src/services/taskService.js';
import { errorHandler } from '../../src/middleware/errorMiddleware.js';

// Mock taskService
jest.mock('../../src/services/taskService.js');

const app = express();
app.use(express.json());
app.get('/tasks', taskController.getTasks);
app.post('/tasks', taskController.createTask);
app.put('/tasks/:id', taskController.updateTask);
app.delete('/tasks/:id', taskController.deleteTask);
app.use(errorHandler);

describe('taskController', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('GET /tasks should return tasks', async () => {
    const mockData = { data: [{ title: 'Task1' }], meta: { total: 1, page: 1, limit: 10, totalPages: 1 } };
    taskService.getTasks.mockResolvedValue(mockData);

    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(200);
    expect(res.body.data).toEqual(mockData);
    expect(res.body.message).toBe('Tasks fetched successfully');
  });

  test('POST /tasks should create task', async () => {
    const mockTask = { _id: '1', title: 'New Task' };
    taskService.createTask.mockResolvedValue(mockTask);

    const res = await request(app)
      .post('/tasks')
      .send({ title: 'New Task' });
    
    expect(res.statusCode).toBe(201);
    expect(res.body.data).toEqual(mockTask);
    expect(res.body.message).toBe('Task created successfully');
  });

  test('PUT /tasks/:id should update task', async () => {
    const mockTask = { _id: '1', title: 'Updated Task' };
    taskService.updateTask.mockResolvedValue(mockTask);

    const res = await request(app)
      .put('/tasks/1')
      .send({ title: 'Updated Task' });

    expect(res.statusCode).toBe(200);
    expect(res.body.data).toEqual(mockTask);
    expect(res.body.message).toBe('Task updated successfully');
  });

  test('DELETE /tasks/:id should delete task', async () => {
    const mockMessage = { message: 'Task deleted successfully' };
    taskService.deleteTask.mockResolvedValue(mockMessage);

    const res = await request(app).delete('/tasks/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.data).toEqual(mockMessage);
    expect(res.body.message).toBe('Task deleted successfully');
  });

  test('should handle service errors', async () => {
    taskService.getTasks.mockRejectedValue(new Error('Service failed'));

    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(500);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toBe('Service failed');
  });
});
