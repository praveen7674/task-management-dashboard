import mongoose from "mongoose";
import { z } from "zod";
import { Task } from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

const taskSchema = z.object({
  title: z.string().min(2).max(120),
  description: z.string().max(1000).optional().default(""),
  status: z.enum(["pending", "completed"]).optional()
});

const ensureValidTaskId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    errorResponse(res, "Invalid task id", 400);
    return false;
  }
  return true;
};

export const getTasks = asyncHandler(async (req, res) => {
  const { status = "all", search = "", page = 1, limit = 10 } = req.query;
  const query = { user: req.user._id };

  if (status === "pending" || status === "completed") {
    query.status = status;
  }
  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  const [tasks, total] = await Promise.all([
    Task.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber),
    Task.countDocuments(query)
  ]);

  const stats = await Task.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(req.user._id) } },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 }
      }
    }
  ]);

  const completed = stats.find((x) => x._id === "completed")?.count || 0;
  const pending = stats.find((x) => x._id === "pending")?.count || 0;

  return successResponse(res, {
    tasks,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber)
    },
    stats: {
      all: total,
      completed,
      pending
    }
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) {
    return errorResponse(res, "Validation failed", 400, parsed.error.flatten());
  }

  const task = await Task.create({
    ...parsed.data,
    user: req.user._id
  });

  return successResponse(res, { task }, "Task created", 201);
});

export const updateTask = asyncHandler(async (req, res) => {
  if (!ensureValidTaskId(req.params.id, res)) return;
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) {
    return errorResponse(res, "Validation failed", 400, parsed.error.flatten());
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    parsed.data,
    { new: true }
  );
  if (!task) {
    return errorResponse(res, "Task not found", 404);
  }
  return successResponse(res, { task }, "Task updated");
});

export const deleteTask = asyncHandler(async (req, res) => {
  if (!ensureValidTaskId(req.params.id, res)) return;
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) {
    return errorResponse(res, "Task not found", 404);
  }
  return successResponse(res, null, "Task deleted");
});

export const updateTaskStatus = asyncHandler(async (req, res) => {
  if (!ensureValidTaskId(req.params.id, res)) return;
  const statusSchema = z.object({ status: z.enum(["pending", "completed"]) });
  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) {
    return errorResponse(res, "Validation failed", 400, parsed.error.flatten());
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status: parsed.data.status },
    { new: true }
  );

  if (!task) {
    return errorResponse(res, "Task not found", 404);
  }
  return successResponse(res, { task }, "Task status updated");
});
