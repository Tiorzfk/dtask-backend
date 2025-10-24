import Task from '../models/Task.js';
import AppError from '../utils/AppError.js';

export const getTasks = async (query) => {
  const { page = 1, limit = 10, sort = 'createdAt', order = 'desc', status, search } = query;

  const filter = {};

  if (status) filter.status = status;

  // Handle search title & description
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },       // case-insensitive
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .sort({ [sort]: order === 'desc' ? -1 : 1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  return {
    data: tasks,
    meta: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const createTask = async (data) => {
  if (!data.title) throw new AppError('Task title is required', 400);
  const task = new Task(data);
  return await task.save();
};

export const updateTask = async (id, data) => {
  const task = await Task.findByIdAndUpdate(id, data, { new: true });
  if (!task) throw new AppError('Task not found', 404);
  return task;
};

export const deleteTask = async (id) => {
  const task = await Task.findByIdAndDelete(id);
  if (!task) throw new AppError('Task not found', 404);
  return { message: 'Task deleted successfully' };
};
