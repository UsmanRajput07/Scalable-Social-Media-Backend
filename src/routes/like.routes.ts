import { Router } from "express";
import { create } from "../controllers/likeController.js";

const likeRouter = Router();

likeRouter.post("/create", create);

export default likeRouter;
