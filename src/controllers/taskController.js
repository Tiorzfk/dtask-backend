import * as taskService from '../services/taskService.js';
import { successResponse } from '../utils/response.js';

export const getTasks = async (req, res, next) => {
  try {
    const { search, status, page, sortKey, sortAsc, limit } = req.query
    
    const result = await taskService.getTasks({ search, status, page, limit, ...(sortKey && { sort: sortKey, order: sortAsc == 'true' ? 'asc' : 'desc' } )});
    return successResponse(res, result, 'Tasks fetched successfully');
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const result = await taskService.createTask(req.body);
    return successResponse(res, result, 'Task created successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const result = await taskService.updateTask(req.params.id, req.body);
    return successResponse(res, result, 'Task updated successfully');
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const result = await taskService.deleteTask(req.params.id);
    return successResponse(res, result, 'Task deleted successfully');
  } catch (error) {
    next(error);
  }
};
