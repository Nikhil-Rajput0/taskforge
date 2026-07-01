const express = require("express");
const { body, param, query } = require("express-validator");
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

// All task routes require a logged-in user
router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: CRUD operations for tasks (owner-scoped for users, global for admins)
 */

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: List tasks (own tasks for user role, all tasks for admin role)
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [todo, in-progress, done] }
 *       - in: query
 *         name: priority
 *         schema: { type: string, enum: [low, medium, high] }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *     responses:
 *       200: { description: Paginated list of tasks }
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string, example: "Finish resume" }
 *               description: { type: string, example: "Tailor it for backend intern roles" }
 *               status: { type: string, enum: [todo, in-progress, done] }
 *               priority: { type: string, enum: [low, medium, high] }
 *               dueDate: { type: string, format: date }
 *     responses:
 *       201: { description: Task created }
 */
router
  .route("/")
  .get(
    [
      query("status").optional().isIn(["todo", "in-progress", "done"]),
      query("priority").optional().isIn(["low", "medium", "high"]),
    ],
    validate,
    getTasks
  )
  .post(
    [
      body("title").trim().notEmpty().withMessage("Title is required").isLength({ max: 120 }),
      body("description").optional().isLength({ max: 1000 }),
      body("status").optional().isIn(["todo", "in-progress", "done"]),
      body("priority").optional().isIn(["low", "medium", "high"]),
      body("dueDate").optional().isISO8601().withMessage("dueDate must be a valid date"),
    ],
    validate,
    createTask
  );

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     summary: Get a single task by id
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Task found }
 *       404: { description: Task not found }
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Task updated }
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Task deleted }
 */
router
  .route("/:id")
  .get([param("id").isMongoId().withMessage("Invalid task id")], validate, getTask)
  .put(
    [
      param("id").isMongoId().withMessage("Invalid task id"),
      body("title").optional().trim().isLength({ max: 120 }),
      body("description").optional().isLength({ max: 1000 }),
      body("status").optional().isIn(["todo", "in-progress", "done"]),
      body("priority").optional().isIn(["low", "medium", "high"]),
      body("dueDate").optional().isISO8601(),
    ],
    validate,
    updateTask
  )
  .delete([param("id").isMongoId().withMessage("Invalid task id")], validate, deleteTask);

module.exports = router;
