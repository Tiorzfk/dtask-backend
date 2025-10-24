import * as taskService from '../../src/services/taskService.js';
import Task from '../../src/models/Task.js';
import AppError from '../../src/utils/AppError.js';

// Mock Mongoose methods
jest.mock('../../src/models/Task.js');

describe('taskService', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    test('should create a task successfully', async () => {
      const mockData = { title: 'Test Task' };
      Task.mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockData),
      }));

      const result = await taskService.createTask(mockData);
      expect(result).toEqual(mockData);
    });

    test('should throw AppError if title is missing', async () => {
      await expect(taskService.createTask({})).rejects.toThrow(AppError);
    });
  });

  describe('getTasks', () => {
    test('should return tasks with meta', async () => {
      const mockTasks = [{ title: 'Task 1' }];
      Task.countDocuments.mockResolvedValue(1);
      Task.find.mockReturnValue({
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockResolvedValue(mockTasks),
      });

      const query = {};
      const result = await taskService.getTasks(query);
      expect(result.data).toEqual(mockTasks);
      expect(result.meta.total).toBe(1);
    });
  });

  describe('updateTask', () => {
    test('should update task successfully', async () => {
      const mockTask = { title: 'Updated' };
      Task.findByIdAndUpdate.mockResolvedValue(mockTask);

      const result = await taskService.updateTask('id123', { title: 'Updated' });
      expect(result).toEqual(mockTask);
    });

    test('should throw AppError if task not found', async () => {
      Task.findByIdAndUpdate.mockResolvedValue(null);
      await expect(taskService.updateTask('id123', {})).rejects.toThrow(AppError);
    });
  });

  describe('deleteTask', () => {
    test('should delete task successfully', async () => {
      Task.findByIdAndDelete.mockResolvedValue({ _id: 'id123' });

      const result = await taskService.deleteTask('id123');
      expect(result).toEqual({ message: 'Task deleted successfully' });
    });

    test('should throw AppError if task not found', async () => {
      Task.findByIdAndDelete.mockResolvedValue(null);
      await expect(taskService.deleteTask('id123')).rejects.toThrow(AppError);
    });
  });
});
