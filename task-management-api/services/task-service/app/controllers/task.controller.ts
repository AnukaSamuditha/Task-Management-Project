import { Request, Response } from "express";
import Task from "../models/task.model.js";
import { type AuthRequest } from "../types/index.js";
import { taskCreateSchema, taskUpdateSchema } from "../schemas/index.js";
import logger from "../configs/logger.js";

const createTask = async (req: Request, res: Response) => {
  try {
    const validationResult = taskCreateSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: "Data validation failed",
        details: validationResult.error,
      });
    }

    const userID = (req as AuthRequest).userID;

    if (!userID) {
      return res.status(401).json({
        error: "Unauthorized request!",
      });
    }

    const newTask = await Task.create({
      name: validationResult.data.name,
      description: validationResult.data.description,
      status: validationResult.data.status,
      priority: validationResult.data.priority,
      userID,
    });

    logger.info(
      `Task created successfully: ${newTask.dataValues.id} by user: ${userID}`,
    );
    res.status(201).json({
      message: "Task is created successfully",
      task: newTask,
    });
  } catch (error) {
    logger.error("Error in creating the task", { error });
    res.status(500).json({
      error: "Error in creating the task",
      details: error,
    });
  }
};

const getTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Missing required information",
      });
    }

    const userID = (req as AuthRequest).userID;

    if (!userID) {
      return res.status(401).json({
        error: "Unauthorized request!",
      });
    }

    const task = await Task.findOne({
      where: {
        id,
        userID,
      },
    });

    if (!task) {
      return res.status(404).json({
        error: "Task not found!",
      });
    }

    res.status(200).json({
      task,
    });
  } catch (error) {
    logger.error("Error in finding the task", { error });
    res.status(500).json({
      error: "Error in finding the task",
      details: error,
    });
  }
};

const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, status, priority, description } = req.body;

    if (!id) {
      return res.status(400).json({
        message: "Missing required information",
      });
    }

    const userID = (req as AuthRequest).userID;

    if (!userID) {
      return res.status(401).json({
        error: "Unauthorized request!",
      });
    }

    const validationResult = taskUpdateSchema.safeParse({
      name,
      status,
      priority,
      description,
    });

    if (!validationResult.success) {
      return res.status(400).json({
        error: "Data validation failed",
        details: validationResult.error,
      });
    }

    const updateData = validationResult.data;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "At least one field must be provided for update",
      });
    }

    const task = await Task.findOne({
      where: {
        id,
        userID,
      },
    });

    if (!task) {
      return res.status(404).json({
        error: "Task not found!",
      });
    }

    await task.update(updateData);

    logger.info(`Task updated successfully: ${id} by user: ${userID}`);
    return res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    logger.error("Error in updating the task", { error });
    res.status(500).json({
      error: "Error in updating the task",
      details: error,
    });
  }
};

const deleteTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Missing required information",
      });
    }

    const userID = (req as AuthRequest).userID;

    if (!userID) {
      return res.status(401).json({
        error: "Unauthorized request!",
      });
    }

    const task = await Task.findOne({
      where: {
        id,
        userID,
      },
    });

    if (!task) {
      return res.status(404).json({
        error: "Task not found!",
      });
    }

    await task.destroy();

    logger.info(`Task deleted successfully: ${id} by user: ${userID}`);
    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    logger.error("Error in deleting the task", { error });
    res.status(500).json({
      error: "Error in deleting the task",
      details: error,
    });
  }
};

const getUserTasks = async (req: Request, res: Response) => {
  try {
    const userID = (req as AuthRequest).userID;

    if (!userID) {
      return res.status(401).json({
        error: "Unauthorized request!",
      });
    }

    const tasks = await Task.findAll({
      where: { userID },
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      message: "Tasks fetched successfully",
      tasks,
    });
  } catch (error) {
    logger.error("Error in finding user tasks", { error });
    res.status(500).json({
      error: "Error in finding user tasks",
      details: error,
    });
  }
};

export { createTask, getTask, updateTask, deleteTask, getUserTasks };
