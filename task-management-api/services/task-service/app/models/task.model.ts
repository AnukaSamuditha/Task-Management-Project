import { db } from "../configs/database.js";
import { DataTypes, Model } from "sequelize";
import {
  TaskAttributes,
  TaskCreationAttributes,
  TaskPriority,
  TaskStatus,
} from "../types/index.js";

const Task = db.define<Model<TaskAttributes, TaskCreationAttributes>>(
  "task",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        len: [3, 50],
      },
    },
    description: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: TaskStatus.TODO,
      validate: {
        isIn: [Object.values(TaskStatus)],
      },
    },
    priority: {
      type: DataTypes.STRING,
      defaultValue: TaskPriority.MEDIUM,
      validate: {
        isIn: [Object.values(TaskPriority)],
      },
    },
    userID: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    indexes: [
      { fields: ["userID"] },
      { fields: ["priority"] },
      { fields: ["status"] },
    ],
  },
);

export default Task;
