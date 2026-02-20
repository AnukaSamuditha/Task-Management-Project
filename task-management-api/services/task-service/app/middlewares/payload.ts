import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../types/index.js";

export const extractUser = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(" ")[1];
  const decoded = jwt.decode(token as string) as {
    userID: string;
  };
  (req as AuthRequest).userID = decoded.userID;
  next();
};
