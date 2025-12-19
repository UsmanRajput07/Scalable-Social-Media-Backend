import type { Request, Response } from "express";
import { prisma } from "../../libs/prisma.js";
import { upsertUser } from "../services/user.service.js";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    return res.json({ message: "users found successfully", data: users });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
export const getUser = async (req: Request, res: Response) => {
  const { email } = req.body;

  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json({ message: `user found successfull`, data: user });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({
      message: "userName and email required to create the user",
    });
  }
  try {
    const user = await upsertUser(name, email);
    return res.json({
      message: "user created successfully",
      data: user,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "error while find the user in database",
    });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const user = await prisma.user.update({
      where: { email },
      data: {
        deletedAt: new Date(),
      },
    });

    return res.json({
      message: "User soft-deleted successfully",
      data: user,
    });
  } catch (err) {
    console.error(err);
    return res.status(404).json({
      message: "User not found or already deleted",
    });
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
