import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../libs/prisma.js";
import type { Post } from "../types/post.type.js";
import createHttpError from "http-errors";

export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const {
    title,
    published = true,
    authorId,
    content,
    imageUrl,
    category,
  }: Post = req.body;

  try {
    const post = await prisma.post.create({
      data: {
        title,
        published,
        authorId,
        content,
        imageUrl,
        category,
      },
    });

    return res.json({ message: "Post created successfully", data: post });
  } catch (err) {
    return next(createHttpError(500, "Internal server error"));
  }
};

export const updatePost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Post id is required" });
  }
  const {
    title,
    published = true,
    authorId,
    content,
    imageUrl,
    category,
  }: Post = req.body;

  try {
    const post = await prisma.post.update({
      where: { id: Number(id) },
      data: {
        title,
        published,
        authorId,
        content,
        imageUrl,
        category,
      },
    });

    return res.json({ message: "Post updated successfully", data: post });
  } catch (err) {
    return next(createHttpError(500, "Internal server error"));
  }
};

export const getPosts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const posts = await prisma.post.findMany();
    return res.json({ message: "Posts fetched successfully", data: posts });
  } catch (err) {
    return next(createHttpError(500, "Internal server error"));
  }
};

export const getPost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  if (!id) {
    throw createHttpError(400, "Post id is required");
  }
  try {
    const post = await prisma.post.findUnique({ where: { id: Number(id) } });
    return res.json({ message: "Post fetched successfully", data: post });
  } catch (err) {
    return next(createHttpError(500, "Internal server error"));
  }
};
