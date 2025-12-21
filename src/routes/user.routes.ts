import { Router } from "express";
import {
  createUser,
  deleteUser,
  getUser,
  getUsers,
  restoreUser,
} from "../controllers/userController.js";

const userRouter = Router();

userRouter.get("/get", getUser);
userRouter.get("/gets", getUsers);
userRouter.post("/create", createUser);
userRouter.post("/delete", deleteUser);
userRouter.post("/restore", restoreUser);

export default userRouter;
