const asyncHandler = require("express-async-handler");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");

/**
 * @desc    Get all tasks (own tasks for user, all tasks for admin)
 *          Supports pagination + filtering: ?status=&priority=&page=&limit=
 * @route   GET /api/v1/tasks
 * @access  Private
 */
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, page = 1, limit = 10 } = req.query;

  const filter = req.user.role === "admin" ? {} : { owner: req.user._id };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .populate("owner", "name email")
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Task.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      tasks,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum) || 1,
        limit: limitNum,
      },
    },
  });
});

/**
 * @desc    Get a single task by id
 * @route   GET /api/v1/tasks/:id
 * @access  Private
 */
const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id).populate("owner", "name email");

  if (!task) throw new ApiError(404, "Task not found.");

  if (req.user.role !== "admin" && String(task.owner._id) !== String(req.user._id)) {
    throw new ApiError(403, "You do not have access to this task.");
  }

  res.status(200).json({ success: true, data: { task } });
});

/**
 * @desc    Create a new task
 * @route   POST /api/v1/tasks
 * @access  Private
 */
const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
    owner: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: { task },
  });
});

/**
 * @desc    Update a task
 * @route   PUT /api/v1/tasks/:id
 * @access  Private
 */
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new ApiError(404, "Task not found.");

  if (req.user.role !== "admin" && String(task.owner) !== String(req.user._id)) {
    throw new ApiError(403, "You do not have access to this task.");
  }

  const allowedFields = ["title", "description", "status", "priority", "dueDate"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) task[field] = req.body[field];
  });

  await task.save();

  res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: { task },
  });
});

/**
 * @desc    Delete a task
 * @route   DELETE /api/v1/tasks/:id
 * @access  Private
 */
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new ApiError(404, "Task not found.");

  if (req.user.role !== "admin" && String(task.owner) !== String(req.user._id)) {
    throw new ApiError(403, "You do not have access to this task.");
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
    data: { id: req.params.id },
  });
});

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
