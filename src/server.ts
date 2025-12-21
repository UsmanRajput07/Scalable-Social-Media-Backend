import express from "express";
import { _configFile } from "./config/config.js";
import userRouter from "./routes/user.routes.js";
import postRouter from "./routes/post.routes.js";
import { globalErrorHandler } from "./middlerware/globalErrorHandler.js";
import likeRouter from "./routes/like.routes.js";
const { port } = _configFile;

const app = express();

app.use(express.json());

app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);
app.use("/api/v1/like", likeRouter);

app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
