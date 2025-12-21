import type { Request, Response, NextFunction } from "express";
import createHttpError from "http-errors";
import { prisma } from "../../libs/prisma.js";

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { postId, userId } = req.body;
  if (!postId || !userId) {
    return next(createHttpError(400, "Post id and user id are required"));
  }
  try {
    const like = await prisma.like.create({
      data: {
        postId,
        userId,
      },
    });
    return res.json({ message: "Like created successfully", data: like });
  } catch (err) {
    return next(createHttpError(500, "Internal server error"));
  }
};
