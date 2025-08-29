import { router } from "./router";
import { userRouter } from "./routers/user";
import { postRouter } from "./routers/post";
import { authRouter } from "./routers/auth";
import { fileRouter } from "./routers/file";

export const appRouter = router({
  user: userRouter,
  post: postRouter,
  auth: authRouter,
  file: fileRouter,
});

export type AppRouter = typeof appRouter;
