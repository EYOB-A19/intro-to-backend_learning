import express from "express";

const app = express();

//parsing json request
app.use(express.json());

//importing routes
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

//decalring
app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

// example route http://localhost:8000/api/v1/users/register
export default app;
