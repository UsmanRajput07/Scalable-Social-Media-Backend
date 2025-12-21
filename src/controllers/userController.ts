import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../libs/prisma.js";
import { upsertUser } from "../services/user.service.js";
import createHttpError from "http-errors";

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await prisma.user.findMany();
    res.json({ message: "Users fetched successfully", data: users });
  } catch (error) {
    next(createHttpError(500, "Failed to fetch users"));
  }
};
export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email } = req.body;

  if (!email) {
    return next(createHttpError(400, "Email is required"));
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw createHttpError(404, "User not found");
    }

    res.json({ message: "User found successfully", data: user });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return next(createHttpError(400, "Name and email are required"));
  }
  try {
    const user = await upsertUser(name, email);
    return res.json({
      message: "user created successfully",
      data: user,
    });
  } catch (err) {
    next(createHttpError(500, "Failed to create user"));
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email } = req.body;

  if (!email) {
    return next(createHttpError(400, "Email is required"));
  }

  try {
    const user = await prisma.user.update({
      where: { email },
      data: { deletedAt: new Date() },
    });

    res.json({
      message: "User soft-deleted successfully",
      data: user,
    });
  } catch (error) {
    next(createHttpError(404, "User not found or already deleted"));
  }
};

export const restoreUser = async (req: Request, res: Response) => {
  const { email } = req.body;

  try {
    const user = await prisma.user.update({
      where: { email },
      data: {
        deletedAt: null,
      },
    });

    res.json({ message: "User restored successfully", data: user });
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};
