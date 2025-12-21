import { Router } from "express";
import {
  createPost,
  getPost,
  getPosts,
  updatePost,
} from "../controllers/postController.js";

const postRouter = Router();

postRouter.post("/create", createPost);
postRouter.post("/update/:id", updatePost);
postRouter.get("/gets", getPosts);
postRouter.get("/get/:id", getPost);

export default postRouter;
